import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Lets the browser fetch the map shapes (src/data/worldShapes.ts) while it is still downloading the JS. */
function preloadWorldShapes(): Plugin {
  return {
    name: 'preload-world-shapes',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((f) => /countries-50m-[\w-]+\.json$/.test(f))
        if (!file) return html
        return html.replace('</head>', `  <link rel="preload" href="./${file}" as="fetch" crossorigin />\n  </head>`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadWorldShapes()],
  // Relative asset paths, so the build works from any sub-path (e.g. GitHub Pages /mundoparvo/)
  base: './',
  build: { chunkSizeWarningLimit: 1200 },
})
