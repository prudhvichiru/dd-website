import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** While developing, serves every page at the same address it has on the live website (about-us.html and so on). */
function pages(): Plugin {
  return {
    name: 'website-pages',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? '/').split('?')[0];
        const slug = path === '/' ? 'index' : path.match(/^\/([a-z-]+)\.html$/)?.[1];
        if (!slug) return next();
        try {
          const { render } = await server.ssrLoadModule('/src/entry-server.tsx');
          const html: string | null = render(slug, { dev: true });
          if (!html) return next();
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url ?? '/', html));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'custom',
  base: './',
  plugins: [react(), pages()],
  server: { port: 5180 },
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        cssCodeSplit: false, // one stylesheet: assets/style.css
        rollupOptions: {
          input: 'src/main.tsx',
          output: { format: 'iife', entryFileNames: 'assets/site.js', assetFileNames: 'assets/[name][extname]' },
        },
      },
}));
