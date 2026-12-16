import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// base './' => funciona igual a GitHub Pages (subcarpeta) i a Firebase Hosting (arrel)
export default defineConfig({ plugins: [vue()], base: './' })
