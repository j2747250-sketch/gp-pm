import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * VITE_BASE controls the public path.
 * Local dev: "/". GitHub Actions workflow sets it to "/<repo-name>/" automatically.
 * Example: VITE_BASE=/green-plum/ npm run build
 */
const rawBase = process.env.VITE_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

function escapeForInline(value: string) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

/**
 * GitHub Pages does not rewrite unknown paths to index.html.
 * This emits a 404.html that sends deep links such as /product/xyz to
 * /?/product/xyz, and an inline script in index.html that restores the clean URL.
 */
function githubPagesSpa(): Plugin {
  const b = escapeForInline(base);
  const restoreScript = `<script>(function(){var b=${b};var l=window.location;if(l.search.charAt(1)==='/'){var r=l.search.slice(1).split('&').map(function(s){return s.replace(/~and~/g,'&')}).join('?');window.history.replaceState(null,'',b+r.slice(1)+l.hash);}})();</script>`;

  const notFound = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GREEN PLUM</title>
<style>html,body{height:100%;margin:0;background:#0E2A21;color:#F7F3EC;font-family:Georgia,serif;display:grid;place-items:center}a{color:#D6B784}</style>
<script>
(function(){
  var b=${b};
  var l=window.location;
  var p=l.pathname.indexOf(b)===0?l.pathname.slice(b.length):l.pathname.replace(/^\\//,'');
  var q=l.search?'&'+l.search.slice(1).replace(/&/g,'~and~'):'';
  l.replace(l.origin+b+'?/'+p.replace(/&/g,'~and~')+q+l.hash);
})();
</script>
</head>
<body><p>Taking you to <a href="./">GREEN PLUM</a>…</p></body>
</html>
`;

  return {
    name: 'green-plum-github-pages-spa',
    transformIndexHtml(html) {
      return html.replace('<!--GP_RESTORE-->', restoreScript);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFound });
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), githubPagesSpa()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
