type Value = string | boolean | undefined;

/** The markup for a component with these props, leaving out `undefined` and `false`. */
export function tag(name: string, props: Record<string, Value>, content?: string): string {
	const attributes = Object.entries(props)
		.filter(([, value]) => value !== undefined && value !== false)
		.map(([key, value]) => {
			if (value === true) return ` ${key}`;
			// A value already in braces is an expression.
			return String(value).startsWith('{') ? ` ${key}=${value}` : ` ${key}="${value}"`;
		})
		.join('');
	return content === undefined
		? `<${name}${attributes} />`
		: `<${name}${attributes}>${content}</${name}>`;
}
