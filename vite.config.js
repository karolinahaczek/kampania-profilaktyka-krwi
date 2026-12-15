import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Only the site's own files may load; added to the built page only, since the dev server injects its own scripts
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self' data:", // Vite inlines the smallest fallback font files as data: URLs
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

const csp = {
  name: 'csp',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
};

export default defineConfig({
  plugins: [react(), csp],
  // Relative paths, so the build works at any address, including github.io/zbadaj-krew/
  base: './',
  server: { port: 5174 },
});
