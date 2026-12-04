import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Sur Netlify, l'adresse du site (ex. https://cabinet-dupont-demo.netlify.app) est fournie
// dans la variable URL : on s'en sert pour les liens canoniques et les aperçus de partage.
if (process.env.NETLIFY && process.env.URL && !process.env.VITE_SITE_URL) {
  process.env.VITE_SITE_URL = process.env.URL
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
