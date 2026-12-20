import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
        fixtures: fileURLToPath(new URL('./src/fixtures/index.ts', import.meta.url)),
      },
      formats: ['es'],
    },
    // Apps bring their own Vue; a bundled copy would split reactivity in two.
    rollupOptions: { external: ['vue'] },
  },
})
