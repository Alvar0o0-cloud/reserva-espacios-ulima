import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Rutas relativas a los archivos del build: la app funciona en
  // https://<usuario>.github.io/reserva-espacios-ulima/ y también en local.
  // Sirve porque usamos HashRouter: el navegador siempre carga el mismo index.html.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
