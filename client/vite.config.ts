import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

const isDocker = process.env.BUILD_TARGET === 'docker';

// Support subpath deployments via VITE_BASE_PATH env var (e.g., "/koito/")
const basePath = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base: basePath,
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths(), vanillaExtractPlugin()],
  server: {
    proxy: {
      '/apis': {
        target: 'http://localhost:4110',
        changeOrigin: true,
      },
      '/images': {
        target: 'http://localhost:4110',
        changeOrigin: true,
      }
    }
  },
  resolve: {
		alias: {
			...(isDocker
        ? { 'react-dom/server': 'react-dom/server.node' }
        : {}),
		},
	},
});