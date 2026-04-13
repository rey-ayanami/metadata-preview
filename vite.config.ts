import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'http'

function metaFetchPlugin(): Plugin {
  return {
    name: 'meta-fetch',
    configureServer(server) {
      server.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        const fullUrl = new URL(req.url!, `http://${req.headers.host}`)

        if (fullUrl.pathname !== '/api/fetch') {
          return next()
        }

        const targetUrl = fullUrl.searchParams.get('url')

        if (!targetUrl) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Missing "url" query parameter' }))
          return
        }

        console.log('[meta-fetch] Fetching:', targetUrl)

        try {
          const response = await fetch(targetUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (compatible; MetadataPreview/1.0)',
              'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            },
            redirect: 'follow',
          })

          console.log('[meta-fetch] Response status:', response.status)

          const html = await response.text()
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.end(html)
        } catch (err) {
          console.error('[meta-fetch] Error fetching', targetUrl, err)
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: String(err), url: targetUrl }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), metaFetchPlugin()],
})
