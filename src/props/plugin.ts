import path from 'node:path';
import type { Plugin } from 'vite';
import { extractProps } from './extract.ts';

const id = 'virtual:props-reference';
const resolved = `\0${id}`;

/**
 * Serves the props reference as `virtual:props-reference`, made afresh when a component or the
 * package's exports change, so the dev server shows a new prop or comment straight away.
 */
export function propsReference(): Plugin {
	let root = process.cwd();
	return {
		name: 'props-reference',
		configResolved(config) {
			root = config.root;
		},
		resolveId: (source) => (source === id ? resolved : undefined),
		load: (loaded) =>
			loaded === resolved ? `export default ${JSON.stringify(extractProps(root))};` : undefined,
		configureServer(server) {
			const lib = path.join(root, 'src/lib');
			server.watcher.on('change', (file) => {
				if (!file.startsWith(lib) || file.includes('.test.')) return;
				const module = server.moduleGraph.getModuleById(resolved);
				if (module) void server.reloadModule(module);
			});
		}
	};
}
