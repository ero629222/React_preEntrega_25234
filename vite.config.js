// ASEGÚRATE DE QUE defineConfig ESTÉ INCLUIDO EN ESTA IMPORTACIÓN:
//import { defineConfig } from 'vite' 
//import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/  comentario 
//export default defineConfig({
 // plugins: [react()],
  
  // Base para rutas relativas, corregida en el paso anterior
 // base: './', 
//}) 


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // ¡Comentamos esta línea!  base: '/papa/',  ya que FUERZA LA RUTA ABSOLUTA DEL SUBDIRECTORIO
  // para local o web segun corresponda 
 base: '/papa/', 
})
