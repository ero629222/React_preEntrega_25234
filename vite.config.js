// ASEGÚRATE DE QUE defineConfig ESTÉ INCLUIDO EN ESTA IMPORTACIÓN:
//import { defineConfig } from 'vite' 
//import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/  comentario 
//export default defineConfig({
 // plugins: [react()],
  
  // Base para rutas relativas, corregida en el paso anterior
 // base: './', 
//}) 


import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    base: env.VITE_PUBLIC_BASE || '/',
  }
})
