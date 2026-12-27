/**
 * Installs the package in a new app, as a real app would, then type checks and builds it. The app
 * shows every example in COMPONENTS.md. It has no SvelteKit, since the package must not need it.
 *
 *   node scripts/check-install.mjs                                    what `dist/` holds now
 *   node scripts/check-install.mjs github:msvens/mellow-ui#v0.1.0     a release
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
// Outside the repo, so that nothing is found in its node_modules.
const app = mkdtempSync(path.join(tmpdir(), 'mellow-ui-install-'));
const run = (cwd, ...args) => execFileSync('pnpm', args, { cwd, stdio: 'inherit' });
const write = (file, text) => writeFileSync(path.join(app, file), text);

function packed() {
	run(root, 'pack', '--pack-destination', app);
	const file = readdirSync(app).find((name) => name.endsWith('.tgz'));
	return `file:${path.join(app, file)}`;
}

/** The app's markup: every example as it stands in COMPONENTS.md. */
function examples() {
	const text = readFileSync(path.join(root, 'COMPONENTS.md'), 'utf8');
	const found = [...text.matchAll(/```svelte\n(.*?)```/gs)].map((match) => match[1]);
	if (found.length === 0) throw new Error('No examples found in COMPONENTS.md');
	return found.join('\n');
}

// What the examples leave out.
const script = `<script lang="ts">
	import { ArrowPath, Cog6Tooth, User } from 'svelte-hero-icons';
	import {
		Badge, Button, Card, Carousel, Checkbox, Collapsible, ConfirmDialog, createTheme, DatePicker, Dialog, Footer, IconButton,
		Link, Navbar, Notice, PhotoCarousel, PhotoGrid, Popover, preventFieldZoom, RadioGroup,
		SearchPicker, SegmentedControl, Select, Slider, Table, Tabs, TextField, toast, Toaster, Toggle, Tooltip, type Photo, type SelectOption,
		type TableColumn
	} from '@msvens/mellow-ui';

	const theme = createTheme({ default: 'dark' });
	$effect(() => {
		preventFieldZoom();
		return theme.init();
	});

	const page = { url: new URL('http://localhost/today') };
	const save = () => {};
	const remove = () => {};
	const find = (text: string) => text;
	const loadYear = (year: number) => year;
	const players = [{ id: 1, name: 'Anna', club: 'Norra', rating: 1900 }];
	const columns: TableColumn<(typeof players)[number]>[] = [
		{ id: 'name', header: 'Name', accessor: 'name' }
	];
	const clubs: SelectOption<string>[] = [{ value: 'norra', label: 'Norra' }];
	const photos: Photo[] = [{ id: '1', href: '#1', src: '/1.jpg', alt: 'One' }];
	const nameError: string | undefined = undefined;
	const to = '2026-12-31';

	let name = $state('');
	let about = $state('');
	let remember = $state(false);
	let notify = $state(false);
	let live = $state(false);
	let tab = $state('games');
	let round = $state(1);
	const rounds = [1, 2, 3];
	const dateOf = (round: number) => round + ' Jan';
	let size = $state('m');
	const sizes = [{ value: 'm', label: 'Medium' }];
	let kind = $state('elo');
	const kinds = [{ value: 'elo', label: 'Elo' }];
	let busy = $state(false);
	let day = $state(1);
	let cell = $state<HTMLElement>();
	let dayOpen = $state(false);
	let chosen = $state<(typeof players)[number]>();
	let weight = $state(40);
	let balance = $state(50);
	const rerank = (value: number) => value;
	const findPlayers = async (text: string) => players.filter((p) => p.name.includes(text));
	let more = $state(false);
	let refreshing = $state(false);
	const refresh = () => {};
	let order = $state('new');
	let year = $state(2026);
	let chosenClubs = $state<string[]>([]);
	let from = $state('');
	let month = $state('');
	let open = $state(false);
	let tip = $state(false);
	let anchor = $state<HTMLElement>();
	let club = $state('norra');
	const clubError: string | undefined = undefined;
</script>
`;

try {
	const spec = process.argv[2] ?? packed();
	const own = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).devDependencies;
	const tools = [
		'@sveltejs/vite-plugin-svelte',
		'@tailwindcss/vite',
		'svelte',
		'svelte-check',
		'svelte-hero-icons',
		'tailwindcss',
		'typescript',
		'vite'
	];

	mkdirSync(path.join(app, 'src'));
	write(
		'package.json',
		JSON.stringify({
			name: 'install-check',
			private: true,
			type: 'module',
			dependencies: {
				'@msvens/mellow-ui': spec,
				...Object.fromEntries(tools.map((tool) => [tool, own[tool]]))
			}
		})
	);
	write('pnpm-workspace.yaml', readFileSync(path.join(root, 'pnpm-workspace.yaml')));
	write(
		'vite.config.js',
		`import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
export default { plugins: [tailwindcss(), svelte()] };
`
	);
	write(
		'tsconfig.json',
		JSON.stringify({
			compilerOptions: {
				strict: true,
				module: 'esnext',
				moduleResolution: 'bundler',
				target: 'esnext',
				verbatimModuleSyntax: true,
				noEmit: true,
				// As in SvelteKit's template. svelte-hero-icons has an error in its types.
				skipLibCheck: true,
				types: ['svelte', 'vite/client']
			},
			include: ['src']
		})
	);
	write('index.html', '<div id="app"></div><script type="module" src="/src/main.ts"></script>');
	write(
		'src/main.ts',
		`import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
mount(App, { target: document.getElementById('app')! });
`
	);
	write(
		'src/app.css',
		"@import 'tailwindcss';\n@import '@msvens/mellow-ui/theme.css';\n@import '@msvens/mellow-ui/themes/crisp.css';\n"
	);
	write('src/App.svelte', script + examples());

	run(app, 'install', '--no-frozen-lockfile');
	run(app, 'exec', 'svelte-check', '--tsconfig', './tsconfig.json', '--fail-on-warnings');
	run(app, 'exec', 'vite', 'build', '--logLevel', 'warn');

	// The classes are only in the package, so they are missing if Tailwind didn't scan it.
	const assets = path.join(app, 'dist/assets');
	const css = readdirSync(assets)
		.filter((name) => name.endsWith('.css'))
		.map((name) => readFileSync(path.join(assets, name), 'utf8'))
		.join('');
	for (const part of [
		'--ui-surface:',
		'.bg-surface',
		'.text-field-phone',
		'.base\\:bg-accent',
		'data-ui-theme',
		'Geist Variable'
	]) {
		if (!css.includes(part)) throw new Error(`"${part}" is missing from the app's CSS`);
	}
	console.log(`\nInstalled ${spec}: type checks, builds and has its styles.`);
} finally {
	rmSync(app, { recursive: true, force: true });
}
