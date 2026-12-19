import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function folderRoutesPlugin(): Plugin {
  const attach = (middlewares: {
    use: (
      fn: (
        req: { url?: string },
        res: { statusCode: number; setHeader: (name: string, value: string) => void; end: () => void },
        next: () => void,
      ) => void,
    ) => unknown;
  }) => {
    middlewares.use((req, res, next) => {
      const rawUrl = req.url ?? '';
      const qIndex = rawUrl.indexOf('?');
      const pathname = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl;
      const search = qIndex >= 0 ? rawUrl.slice(qIndex) : '';

      if (pathname === '/bride' || pathname === '/reception' || pathname === '/bride-wedding') {
        res.statusCode = 302;
        res.setHeader('Location', `${pathname}/${search}`);
        res.end();
        return;
      }
      next();
    });
  };

  return {
    name: 'folder-routes-redirect',
    configureServer(server) {
      attach(server.middlewares as unknown as Parameters<typeof attach>[0]);
    },
    configurePreviewServer(server) {
      attach(server.middlewares as unknown as Parameters<typeof attach>[0]);
    },
  };
}

// Base './' keeps static builds portable across GitHub Pages subpaths and Cloudflare Pages root deployments.
export default defineConfig({
  base: './',
  plugins: [react(), folderRoutesPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        bride: 'bride/index.html',
        reception: 'reception/index.html',
        brideWedding: 'bride-wedding/index.html',
      },
    },
  },
});
