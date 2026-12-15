// validate-site.mjs — check that every local link/asset resolves and every
// repository has a page. Run after `node build-site.mjs`.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const repos = JSON.parse(readFileSync(join(root, 'data', 'repos.json'), 'utf8'));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const errors = [];

const html = ['index.html', 'roadmap.html', 'subdomains.html', ...readdirSync(join(root, 'projects')).filter((f) => f.endsWith('.html')).map((f) => `projects/${f}`)];
for (const file of html) {
  const text = readFileSync(join(root, file), 'utf8');
  if (!Buffer.from(text, 'utf8').equals(readFileSync(join(root, file)))) errors.push(`${file}: invalid UTF-8`);
  for (const match of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (!url.startsWith('.') || url.startsWith('.//')) continue;
    const target = resolve(dirname(join(root, file)), url.split('#')[0]);
    if (!existsSync(target)) errors.push(`${file}: missing ${url}`);
  }
}
for (const r of repos) {
  const page = join(root, 'projects', `${slug(r.name)}.html`);
  if (!existsSync(page)) errors.push(`missing project page: ${r.name}`);
  if (!existsSync(join(root, 'cname', `${slug(r.name)}.CNAME.example`))) errors.push(`missing CNAME template: ${r.name}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`validated ${html.length} HTML pages, ${repos.length} project pages, ${repos.length} CNAME templates — all links resolve`);
