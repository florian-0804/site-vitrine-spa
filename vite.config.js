import process from 'node:process'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import responsiveImages from './scripts/responsive-images.js'

// Sur Netlify, l'adresse du site (ex. https://cabinet-dupont-demo.netlify.app) est fournie
// dans la variable URL : on s'en sert pour les liens canoniques et les aperçus de partage.
if (process.env.NETLIFY && process.env.URL && !process.env.VITE_SITE_URL) {
  process.env.VITE_SITE_URL = process.env.URL
}

// Client à construire : VITE_CLIENT=emma → src/clients/emma/client.js
// (variable réglée sur chaque site Netlify, ou par `npm run client emma` en local).
// Sans VITE_CLIENT : le fichier modèle src/config/client.js (démos des métiers).
// Seul le client choisi est embarqué : aucun site ne contient les données ni les photos des autres.
const clientName = process.env.VITE_CLIENT?.trim()
if (clientName && !/^[a-z0-9-]+$/.test(clientName)) {
  throw new Error(`VITE_CLIENT="${clientName}" : utilisez seulement des minuscules, chiffres et tirets.`)
}
const clientFile = path.resolve(clientName ? `src/clients/${clientName}/client.js` : 'src/config/client.js')
if (!fs.existsSync(clientFile)) {
  throw new Error(`Client « ${clientName} » introuvable : créez-le avec « npm run client nouveau ${clientName} ».`)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Versions AVIF / WebP des photos, en plusieurs largeurs (build uniquement)
    responsiveImages(),
  ],
  resolve: {
    alias: { '@client': clientFile },
  },
})
