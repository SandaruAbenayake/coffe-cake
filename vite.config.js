import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs/promises';
import path from 'node:path';

const dataFile = path.resolve(process.cwd(), '.coffee-site-data.json');
const defaults = {
  effect: 'none',
  snowEnabled: false,
  keviliEnabled: false,
  posts: [
    {
      id: 'sweet-moment-1',
      title: 'Sweet moments, warm memories',
      category: 'Christmas',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85',
      copy: 'May your Christmas be filled with sweet moments, warm memories, and endless happiness.'
    },
    {
      id: 'sweet-moment-2',
      title: 'A special Avurudu offer',
      category: 'Seasonal',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=85',
      copy: 'Celebrate the season with traditional sweets and special festive offers.'
    }
  ]
};

async function readData() {
  try {
    return JSON.parse(await fs.readFile(dataFile, 'utf8'));
  } catch {
    await fs.writeFile(dataFile, JSON.stringify(defaults, null, 2));
    return defaults;
  }
}

async function writeData(data) {
  await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
}

export default defineConfig({
  plugins: [react(), {
    name: 'coffee-site-api',
    configureServer(server) {
      server.middlewares.use('/api/settings', async (req, res, next) => {
        if (!['GET', 'PUT'].includes(req.method)) return next();
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'GET') {
          res.end(JSON.stringify(await readData()));
          return;
        }

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const update = JSON.parse(body);
            const current = await readData();
            const nextData = { ...current, ...update };
            await writeData(nextData);
            res.end(JSON.stringify(nextData));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid JSON' }));
          }
        });
      });

      server.middlewares.use('/api/posts', async (req, res, next) => {
        if (!['GET', 'POST', 'DELETE'].includes(req.method)) return next();
        res.setHeader('Content-Type', 'application/json');
        const data = await readData();

        if (req.method === 'GET') {
          res.end(JSON.stringify(data.posts));
          return;
        }

        if (req.method === 'DELETE') {
          const id = req.url.slice(1);
          const posts = data.posts.filter(post => post.id !== id);
          await writeData({ ...data, posts });
          res.end(JSON.stringify(posts));
          return;
        }

        let body = '';
        req.on('data', chunk => { body += chunk; });
        req.on('end', async () => {
          try {
            const post = JSON.parse(body);
            const posts = [{ ...post, id: `sweet-moment-${Date.now()}` }, ...data.posts];
            await writeData({ ...data, posts });
            res.end(JSON.stringify(posts));
          } catch {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Invalid JSON' }));
          }
        });
      });
    }
  }]
});
