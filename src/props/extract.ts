/**
 * The props reference of the example site: every public component's props, read from the
 * `…Props` types in the components' module scripts and the defaults in their `$props()`. Generated
 * each time, so it can't drift from the code.
 *
 * Runs in Node (Vite and Vitest), not in the browser.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

export interface PropDoc {
	name: string;
	type: string;
	required: boolean;
	/**
	 * As text, with code in backticks as the descriptions have it: the code from the component, e.g.
	 * `` `'medium'` ``, or the words of an `@default` tag.
	 */
	default?: string;
	/** Declared with `$bindable`, so `bind:` works. */
	bindable: boolean;
	description: string;
	/** Where it is declared, as `src/…:line`. */
	at: string;
}

export interface TypeDoc {
	name: string;
	description: string;
	props: PropDoc[];
}

/** `description` is the Props type's: where other attributes go, and the like. */
export interface ComponentDoc extends TypeDoc {
	/** Types its props use, such as `TableColumn` for Table. */
	related: TypeDoc[];
}

/**
 * Types documented on a component's page beside its props: the items, options and labels it takes.
 * Their names are as exported from the package.
 */
const related: Record<string, string[]> = {
	Carousel: ['CarouselLabels'],
	DatePicker: ['DatePickerLabels'],
	Footer: ['FooterLink'],
	Navbar: ['NavLink', 'NavGroup'],
	PhotoCarousel: ['Photo'],
	PhotoGrid: ['Photo'],
	Popover: ['PopoverTriggerProps'],
	RadioGroup: ['RadioOption'],
	SearchPicker: ['SearchPickerLabels'],
	SegmentedControl: ['SegmentedOption'],
	Select: ['SelectOption', 'SelectLabels'],
	Table: ['TableColumn'],
	Tabs: ['TabItem'],
	Toaster: ['ToastOptions']
};

const blocks = (source: string) => {
	const scripts = [...source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
	const module = scripts.find((s) => /\bmodule\b/.test(s[1]));
	const instance = scripts.find((s) => !/\bmodule\b/.test(s[1]))?.[2] ?? '';
	// Lines before the module script's content, to give positions in the component.
	const offset = module
		? source.slice(0, module.index! + module[0].indexOf('>') + 1).split('\n').length - 1
		: 0;
	return { module: module?.[2] ?? '', instance, offset };
};

/** Each prop's default and whether it is bindable, from `let { … } = $props()`. */
function defaultsOf(instance: string): Map<string, { default?: string; bindable: boolean }> {
	const found = new Map<string, { default?: string; bindable: boolean }>();
	const file = ts.createSourceFile('instance.ts', instance, ts.ScriptTarget.Latest, true);
	const visit = (node: ts.Node) => {
		if (
			ts.isVariableDeclaration(node) &&
			node.initializer &&
			ts.isCallExpression(node.initializer) &&
			node.initializer.expression.getText(file) === '$props' &&
			ts.isObjectBindingPattern(node.name)
		) {
			for (const element of node.name.elements) {
				if (element.dotDotDotToken) continue;
				const name = (element.propertyName ?? element.name)
					.getText(file)
					.replace(/^['"]|['"]$/g, '');
				let init = element.initializer;
				let bindable = false;
				if (init && ts.isCallExpression(init) && init.expression.getText(file) === '$bindable') {
					bindable = true;
					init = init.arguments[0];
				}
				found.set(name, { default: init?.getText(file), bindable });
			}
		}
		ts.forEachChild(node, visit);
	};
	visit(file);
	return found;
}

export function extractProps(root: string): ComponentDoc[] {
	const lib = path.join(root, 'src/lib');
	const dir = path.join(lib, 'components');

	// Each component's module script as a `.svelte.ts` file beside it, which is where TypeScript
	// looks for `./Foo.svelte`, so imports between components resolve too.
	const virtual = new Map<string, string>();
	const offsets = new Map<string, { file: string; lines: number }>();
	const instances = new Map<string, string>();
	for (const file of readdirSync(dir).filter((f) => f.endsWith('.svelte'))) {
		const { module, instance, offset } = blocks(readFileSync(path.join(dir, file), 'utf8'));
		const name = file.replace(/\.svelte$/, '');
		offsets.set(path.join(dir, `${file}.ts`), { file: path.join(dir, file), lines: offset });
		virtual.set(
			path.join(dir, `${file}.ts`),
			`${module}\ndeclare const component: any;\nexport default component;\n`
		);
		instances.set(name, instance);
	}

	const index = readFileSync(path.join(lib, 'index.ts'), 'utf8');
	const components = [...index.matchAll(/export \{ default as (\w+) \}/g)].map((m) => m[1]);
	const exported = new Set([...index.matchAll(/\b(\w+)\b/g)].map((m) => m[1]));
	const props = components.filter((c) => exported.has(`${c}Props`));

	// One file that names every type to document.
	const probe = path.join(lib, '__props_probe.ts');
	const wanted = [...new Set(props.flatMap((c) => [`${c}Props`, ...(related[c] ?? [])]))];

	const options: ts.CompilerOptions = {
		target: ts.ScriptTarget.ESNext,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		strict: true,
		skipLibCheck: true,
		noEmit: true,
		types: []
	};
	const host = ts.createCompilerHost(options);
	const { fileExists, readFile, getSourceFile } = host;
	host.fileExists = (f) => virtual.has(f) || fileExists(f);
	host.readFile = (f) => virtual.get(f) ?? readFile(f);
	host.getSourceFile = (f, v, ...rest) =>
		virtual.has(f)
			? ts.createSourceFile(f, virtual.get(f)!, v, true)
			: getSourceFile(f, v, ...rest);

	// First how many type parameters each has, then each with `any` for all of them: a type whose
	// props depend on one (`href` on Button) then has every variant's props.
	virtual.set(probe, `export type { ${wanted.join(', ')} } from './index.js';\n`);
	const first = ts.createProgram([probe], options, host);
	const arity = new Map<string, number>();
	{
		const checker = first.getTypeChecker();
		const module = checker.getSymbolAtLocation(first.getSourceFile(probe)!)!;
		for (const symbol of checker.getExportsOfModule(module)) {
			const target =
				symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
			const decl = target.declarations?.[0];
			const params =
				decl && (ts.isInterfaceDeclaration(decl) || ts.isTypeAliasDeclaration(decl))
					? (decl.typeParameters?.length ?? 0)
					: 0;
			arity.set(symbol.name, params);
		}
	}
	virtual.set(
		probe,
		`import type * as L from './index.js';\n` +
			wanted
				.map((t) => {
					const n = arity.get(t) ?? 0;
					return `export type ${t}__ = L.${t}${n ? `<${Array(n).fill('any').join(', ')}>` : ''};`;
				})
				.join('\n')
	);
	const program = ts.createProgram([probe], options, host, first);
	const checker = program.getTypeChecker();
	const source = program.getSourceFile(probe)!;
	const aliases = new Map<string, ts.Type>();
	const declared = new Map<string, ts.Symbol>();
	const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(source)!);
	for (const symbol of exports) {
		const name = symbol.name.replace(/__$/, '');
		aliases.set(name, checker.getDeclaredTypeOfSymbol(symbol));
		const reference = (symbol.declarations?.[0] as ts.TypeAliasDeclaration).type;
		const target = checker.getSymbolAtLocation(
			ts.isTypeReferenceNode(reference) ? reference.typeName : reference
		);
		if (target)
			declared.set(
				name,
				target.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(target) : target
			);
	}

	const docText = (symbol: ts.Symbol) =>
		ts
			.displayPartsToString(symbol.getDocumentationComment(checker))
			.replace(/\s*\n\s*/g, ' ')
			.trim();

	/**
	 * As written, but with a named union of literals spelled out as declared (`'small' | 'medium'`)
	 * and a type parameter as what it stands for (`H` of `href`: `string`).
	 */
	const typeText = (decl: ts.PropertySignature) => {
		const node = decl.type;
		if (!node) return 'unknown';
		const flat = (text: string) => text.replace(/\s*\n\s*/g, ' ');
		if (ts.isTypeReferenceNode(node) && !node.typeArguments) {
			let symbol = checker.getSymbolAtLocation(node.typeName);
			if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
			const target = symbol?.declarations?.[0];
			if (target && ts.isTypeParameterDeclaration(target)) {
				if (!target.constraint) return target.name.text;
				const constraint = flat(target.constraint.getText());
				return constraint.replace(/\s*\|\s*undefined\b/g, '').replace(/\bundefined\s*\|\s*/g, '');
			}
			if (target && ts.isTypeAliasDeclaration(target) && ts.isUnionTypeNode(target.type)) {
				const literal = target.type.types.every(
					(t) => ts.isLiteralTypeNode(t) && !ts.isPrefixUnaryExpression(t.literal)
				);
				if (literal) return flat(target.type.getText());
			}
		}
		return flat(node.getText());
	};

	/** A prop with no comment of its own may have its type's, e.g. `LinkColor`'s. */
	const aliasDoc = (decl: ts.PropertySignature) => {
		if (!decl.type || !ts.isTypeReferenceNode(decl.type)) return '';
		let symbol = checker.getSymbolAtLocation(decl.type.typeName);
		if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
		return symbol ? docText(symbol) : '';
	};

	function propsOf(
		name: string,
		defaults = new Map<string, { default?: string; bindable: boolean }>()
	): PropDoc[] {
		const type = aliases.get(name)!;
		const variants = type.isUnion() ? type.types : [type];
		// Every prop of any variant, once, in the order they are declared.
		const symbols = [
			...new Map(variants.flatMap((v) => v.getProperties()).map((s) => [s.name, s])).values()
		];
		const docs: PropDoc[] = [];
		for (const symbol of symbols) {
			// Each variant's own declaration: in a union of variants a prop may be `never` in one.
			const decls = variants
				.map((v) => v.getProperty(symbol.name))
				.filter((s): s is ts.Symbol => !!s)
				.flatMap((s) => s.declarations ?? []);
			const ours = decls.filter(
				(d): d is ts.PropertySignature =>
					ts.isPropertySignature(d) && !d.getSourceFile().fileName.includes('node_modules')
			);
			// Attributes inherited from HTML elements are left out; the type's description says where
			// they go.
			if (ours.length === 0) continue;
			// Variants may differ: Select's `value` is `T | null`, or `T[]` with `multiple`.
			const shown = ours.filter((d) => d.type?.kind !== ts.SyntaxKind.NeverKeyword);
			const decl = shown[0] ?? ours[0];
			let texts = [...new Set((shown.length ? shown : ours).map(typeText))];
			// A variant without the prop says `undefined`; `true` and `false` are in `boolean`.
			if (texts.length > 1) texts = texts.filter((t) => t !== 'undefined' && t !== 'never');
			if (texts.includes('boolean')) texts = texts.filter((t) => t !== 'true' && t !== 'false');
			const fn = (t: string) => (texts.length > 1 && t.includes('=>') ? `(${t})` : t);
			const required = variants.every((v) => {
				const p = v.getProperty(symbol.name);
				return p && !(p.flags & ts.SymbolFlags.Optional);
			});
			const own = defaults.get(symbol.name);
			const declared = variants
				.map((v) => v.getProperty(symbol.name))
				.filter((s): s is ts.Symbol => !!s);
			const described = declared.map(docText).find(Boolean) || aliasDoc(decl);
			// `@default` says it in words where the code reads badly, e.g. a sum.
			const tagged = declared
				.flatMap((s) => s.getJsDocTags(checker))
				.find((t) => t.name === 'default');
			const sourceFile = decl.getSourceFile();
			const line = sourceFile.getLineAndCharacterOfPosition(decl.getStart()).line;
			const real = offsets.get(sourceFile.fileName) ?? { file: sourceFile.fileName, lines: 0 };
			docs.push({
				at: `${path.relative(root, real.file)}:${real.lines + line + 1}`,
				name: symbol.name,
				type: texts.map(fn).join(' | '),
				required,
				default: tagged
					? ts.displayPartsToString(tagged.text)
					: own?.default && `\`${own.default.replace(/\s*\n\s*/g, ' ')}\``,
				bindable: own?.bindable ?? false,
				description: described ?? ''
			});
		}
		// Required first, then in the order they are declared.
		return docs.sort((a, b) => Number(b.required) - Number(a.required));
	}

	/** A type's first paragraph. Any after it are for whoever reads the code, e.g. on `H`. */
	const describe = (name: string) => {
		const symbol = declared.get(name);
		const text = symbol ? ts.displayPartsToString(symbol.getDocumentationComment(checker)) : '';
		return text
			.split(/\n\s*\n/)[0]
			.replace(/\s*\n\s*/g, ' ')
			.trim();
	};

	return props.map((component) => ({
		name: component,
		description: describe(`${component}Props`),
		props: propsOf(`${component}Props`, defaultsOf(instances.get(component) ?? '')),
		related: (related[component] ?? []).map((t) => ({
			name: t,
			description: describe(t),
			props: propsOf(t)
		}))
	}));
}
