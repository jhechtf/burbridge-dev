import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// .md is compiled by the mdsvex Vite plugin (vite.config.ts), then by Svelte.
	extensions: ['.svelte', '.md'],
	preprocess: [vitePreprocess()],

	compilerOptions: {
		experimental: {
			async: true
		}
	},

	kit: {
		adapter: adapter(),
		experimental: {
			remoteFunctions: true
		},
		csp: {
			directives: {
				'worker-src': ['self', 'blob:'],
				'child-src': ['self', 'blob:']
			}
		},
		alias: {
			$components: 'src/lib/components',
			$utils: 'src/lib/util'
		}
	}
};

export default config;
