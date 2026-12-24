// Post-build script: creates dist/app.html as a clean SPA shell (empty #root)
// from dist/index.html so non-home Vercel routes do not inherit the homepage H1 fallback.
import fs from 'node:fs';
import path from 'node:path';

const distIndexPath = path.resolve(process.cwd(), 'dist', 'index.html');
const distAppPath = path.resolve(process.cwd(), 'dist', 'app.html');

if (!fs.existsSync(distIndexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const html = fs.readFileSync(distIndexPath, 'utf8');
const fallbackRegex = /<div id="root">\s*<!--STATIC_HERO_FALLBACK_START-->[\s\S]*?<!--STATIC_HERO_FALLBACK_END-->\s*<\/div>/i;

if (!fallbackRegex.test(html)) {
  console.error('Expected static hero fallback markers not found in dist/index.html');
  process.exit(1);
}

const appShellHtml = html.replace(fallbackRegex, '<div id="root"></div>');
fs.writeFileSync(distAppPath, appShellHtml, 'utf8');
console.log('Generated dist/app.html (clean SPA shell without homepage H1 fallback).');
