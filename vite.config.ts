import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
	plugins: [tsconfigPaths(), react(), svgr()],
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: 'src/test/setupTests.ts',
		coverage: {
			provider: 'v8',
			reporter: ['text', 'html'],
		},
	},
});
