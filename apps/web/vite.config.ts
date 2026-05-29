import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === 'build'

  return {
    plugins: [react()],
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      host: true,
      warmup: {
        clientFiles: ['index.html', './src/main.tsx', './src/App.tsx'],
      },
    },
    build: {
      rolldownOptions: {
        output: {
          assetFileNames: '[ext]/[name]-[hash].[ext]',
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'jse/index-[name]-[hash].js',
          minify: isBuild
            ? {
                compress: {
                  dropDebugger: true,
                  dropConsole: true,
                },
              }
            : false,
        },
      },
      target: 'es2015',
    },
  }
})
