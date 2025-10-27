import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: 'https://github.com/yanelricarte/pwa_utn_react',
  plugins: [react()],
})
