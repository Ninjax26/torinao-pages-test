import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The build goes to an unusual folder on purpose: this project checks that Torinao copes with it.
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'custom-output' },
  server: { proxy: { '/api': 'http://127.0.0.1:4600' } },
})
