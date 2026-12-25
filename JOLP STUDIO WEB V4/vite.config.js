import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Plugin personalizado para mensagens divertidas
const jolpStudioMessages = () => ({
  name: 'jolp-studio-messages',
  buildStart() {
    console.log('\n🎮 JOLP STUDIO CARREGANDO...')
    console.log('⚡ Preparando O Culto das Asas Brancas...')
    console.log('🚀 IIIIRUUUU! Vamos que vamos! kkkkkk\n')
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), jolpStudioMessages()],
  server: {
    port: 3000,
    open: true,
    host: true,
  },
})
