import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Content-Security-Policy for the built site. GitHub Pages can't send security
// headers, so it goes in a <meta> tag. Only added to production builds: the dev
// server injects inline scripts for hot reload, which this policy would block.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  // 'unsafe-inline' covers the loading skeleton's <style> block in index.html
  "style-src 'self' 'unsafe-inline'",
  // data: covers small images and fonts Vite inlines into the bundle
  "img-src 'self' data:",
  "font-src 'self' data:",
  "media-src 'self'",
  // The contact form posts to FormSubmit
  "connect-src 'self' https://formsubmit.co",
  "form-action 'self' https://formsubmit.co",
  "object-src 'none'",
  "base-uri 'self'",
  'upgrade-insecure-requests',
].join('; ')

function sitePlugin() {
  let base = '/'
  return {
    name: 'care2elevate-site',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: contentSecurityPolicy },
          injectTo: 'head-prepend',
        },
      ]
    },
    // GitHub Pages serves 404.html for unknown paths. It forwards the path to the
    // app's index page, which restores it (see src/main.jsx). Generated here so it
    // always uses this build's base path ('/' or '/care2elevate/').
    generateBundle() {
      // Send /some/page?x#y to <base>?p=/some/page?x&h=#y
      const script =
        `var l = window.location; l.replace(l.origin + ${JSON.stringify(base)} + '?p=' + ` +
        `encodeURIComponent(l.pathname + l.search) + (l.hash ? '&h=' + encodeURIComponent(l.hash) : ''))`
      // The page's own policy allows only this exact script, identified by its hash
      const scriptHash = createHash('sha256').update(script).digest('base64')
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${scriptHash}'" />
    <title>Redirecting…</title>
    <script>${script}</script>
  </head>
  <body></body>
</html>
`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitePlugin()],
  base: '/',
})
