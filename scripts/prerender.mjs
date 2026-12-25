import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const serverDir = path.resolve(rootDir, 'dist-server');

const routes = ['/', '/about', '/courses', '/stories', '/contact'];

async function prerender() {
  const templatePath = path.resolve(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Import compiled SSR entry (single source of truth for rendering + SEO)
  const serverEntryPath = pathToFileURL(path.resolve(serverDir, 'entry-server.js')).href;
  const { render, getRouteSEO, renderSeoHeadTags } = await import(serverEntryPath);

  for (const route of routes) {
    const appHtml = render(route);
    const seo = getRouteSEO(route);
    const seoTags = renderSeoHeadTags(seo);

    const html = template
      .replace('<!--SEO_HEAD-->', seoTags)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const outPath =
      route === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)} (${html.length} bytes)`);
  }

  // Write 404.html fallback for GitHub Pages
  const homeHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
  fs.writeFileSync(path.resolve(distDir, '404.html'), homeHtml, 'utf-8');
  console.log('Generated dist/404.html fallback');

  // Clean up temporary SSR build output
  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log('Cleaned up dist-server/');
}

prerender().catch((err) => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
