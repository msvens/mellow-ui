import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vitest/config';
import { propsReference } from './src/props/plugin.ts';

// `src/lib` is the package; `src/routes` is the example app that shows it.
export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			paths: {
				// GitHub Pages serves the site from /mellow-ui.
				base: process.env.BASE_PATH as '/mellow-ui' | undefined,
				// Otherwise resolve() gives other paths in the prerendered pages than in the browser.
				relative: false
			}
		}),
		svelteTesting(),
		propsReference()
	],
	server: { port: 3010, strictPort: true },
	preview: { port: 3010, strictPort: true },
	test: {
		environment: 'jsdom',
		setupFiles: ['src/setupTests.ts'],
		include: ['src/**/*.{test,spec}.ts']
	}
});
