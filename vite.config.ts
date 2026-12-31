import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // GitHub Pages 주소가 /team-toggle/ 아래에 있어서 배포용 파일에만 붙인다
  base: command === 'build' || isPreview ? '/team-toggle/' : '/',
}))
