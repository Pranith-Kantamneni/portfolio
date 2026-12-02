import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs so the build works from a project page
  // (https://<user>.github.io/portfolio/) and from the dev server alike.
  base: "./",
  plugins: [react(), tailwindcss()],
})
