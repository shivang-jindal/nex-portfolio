// build-site.mjs — regenerate the whole NEX portfolio from data/repos.json.
// Every project page is built from the repository's real GitHub README and
// metadata. No feature is invented; the taglines below are taken from the
// READMEs or the GitHub repository descriptions.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const repos = JSON.parse(readFileSync(join(root, 'data', 'repos.json'), 'utf8'));

const CATEGORIES = {
  cli: 'CLI & developer tools',
  apps: 'Web & data workbenches',
  nex: 'NEX ecosystem',
  research: 'Research & systems',
};

const CATEGORY_OF = {
  'leanann': 'cli', 'ctxc': 'cli', 'snipci': 'cli', 'issue-radar': 'cli',
  'dxlint': 'cli', 'firstday': 'cli', 'dep-doctor': 'cli', 'minrepro': 'cli',
  'reviewlab': 'cli', 'claude-forge': 'cli',
  'BioSphere': 'apps', 'Chronos': 'apps', 'CollectFlow': 'apps',
  'CyberScape': 'apps', 'NeuralCartographer': 'apps', 'QuantumNexus': 'apps',
  'RenewRadar': 'apps', 'ShipCheck': 'apps', 'SiteSentinel': 'apps', 'SyncFix': 'apps',
  'nex-portfolio': 'nex', 'nexus-browser': 'nex', 'NexGPT': 'nex',
  'nexhigh-linux': 'nex', 'nexhigh-kali': 'nex', 'syspilot': 'nex',
  'node-os': 'nex', 'proxyforblocksi4': 'nex', 'prxyforblocksi-4.0': 'nex',
  'atlas-ple-harness': 'research',
};

const TAGLINES = {
  'leanann': 'Vector search that fits your RAM budget — hybrid BM25 + product-quantized ANN over a disk-paged HNSW graph.',
  'ctxc': 'One command turns any repo into a compact, agent-ready map.',
  'snipci': 'CI that runs every code snippet in your README, docs, and docstrings.',
  'issue-radar': 'Find the GitHub issue you’ll actually merge, ranked by merge probability.',
  'dxlint': 'Grade a repository’s contributor experience and get a fix PR.',
  'firstday': 'Clone to first merged PR in 60 seconds — detect, verify, map, match, tour.',
  'dep-doctor': 'The upgrade bot that finishes the job — triage and research for dependency upgrades.',
  'minrepro': 'Turn a flaky bug report into a minimal, deterministic reproduction.',
  'reviewlab': 'AI first-pass code review that sounds like you — abstention-first and self-hosted.',
  'claude-forge': 'anvil — provider-independent orchestration runtime for AI agents, with executable evals and guardrails.',
  'BioSphere': 'Conservation research workbench for searching georeferenced GBIF occurrence records.',
  'Chronos': 'Earth observation workbench for discovering satellite scenes and reproducible change briefs.',
  'CollectFlow': 'Invoice and payment collection workflow for small businesses — send, record, follow up, report.',
  'CyberScape': 'Network resilience workbench with observed RIPE RIS route data and explicit tabletop models.',
  'NeuralCartographer': 'Seeded procedural world sketches for game, story, and design prototyping.',
  'QuantumNexus': 'Post-quantum cryptography migration inventory and readiness workbench.',
  'RenewRadar': 'Subscription and renewal management with recurrence, budget alerts, calendar and list views.',
  'ShipCheck': 'Carrier-agnostic shipment tracking and exception management with public status pages.',
  'SiteSentinel': 'Uptime, endpoint, SSL and status-page monitoring for small teams.',
  'SyncFix': 'Monitored one-way data synchronization and repair with dry-run, checkpoints and conflict policies.',
  'nex-portfolio': 'The NEX portfolio site — one page for every repository.',
  'nexus-browser': 'Local-first privacy browser with an offline productivity suite, game hub and app store.',
  'NexGPT': 'Desktop workspace for a textile wholesaler — messaging, inventory, projects and an AI assistant.',
  'nexhigh-linux': 'NexHigh Linux 2.0 “Obsidian Serpent” — a live workstation with native Nexus browser integration.',
  'nexhigh-kali': 'NexHigh Linux 3.0 — Nexus Kali Edition, with Nexus as the default native browser.',
  'syspilot': 'Local-first cross-platform operating system management suite — one desktop control center.',
  'node-os': 'Private custom software project built professionally.',
  'proxyforblocksi4': 'Updated version of proxyforblocksi.',
  'prxyforblocksi-4.0': 'BWOS — a Firebase-ready approval-only community workspace with a terminal-inspired UI.',
  'atlas-ple-harness': 'ATLAS harness and the official PLE evaluation kit source.',
};

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="NEX">
  <defs><path id="nex-band" d="M32 8 L43 15 L35 29 L24 22 Z" fill="#22C55E"/></defs>
  <path d="M32 2 L59 17 V47 L32 62 L5 47 V17 Z" fill="#050805" stroke="#22C55E" stroke-width="2"/>
  <use href="#nex-band"/><use href="#nex-band" transform="rotate(60 32 32)"/>
  <use href="#nex-band" transform="rotate(120 32 32)"/><use href="#nex-band" transform="rotate(180 32 32)"/>
  <use href="#nex-band" transform="rotate(240 32 32)"/><use href="#nex-band" transform="rotate(300 32 32)"/>
  <circle cx="32" cy="32" r="4.5" fill="#050805"/>
</svg>`;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const tag = (r) => TAGLINES[r.name] || r.description || 'Repository in the NEX portfolio.';
const cat = (r) => CATEGORY_OF[r.name] || 'research';

function inline(text) {
  const codes = [];
  let s = esc(text).replace(/`([^`]+)`/g, (_, c) => { codes.push(`<code>${c}</code>`); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => (/^https?:\/\//i.test(src) ? `<img class="inline-img" src="${esc(src)}" alt="${alt}" loading="lazy">` : alt));
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, href) => {
    const safe = /^https?:\/\//i.test(href) || href.startsWith('#') || href.startsWith('./');
    return safe ? `<a href="${esc(href)}"${safe && !href.startsWith('#') ? ' rel="noopener noreferrer"' : ''}>${t}</a>` : t;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
}

function markdown(md) {
  if (!md || !md.trim()) return '';
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let para = [];
  let list = null;
  let fence = null;
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushList = () => { if (list) { out.push(`</${list}>`); list = null; } };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (fence) {
      if (/^\s*```/.test(line)) { out.push(`</code></pre>`); fence = null; }
      else out.push(esc(line));
      continue;
    }
    if (/^\s*```/.test(line)) {
      flushPara(); flushList();
      const lang = line.trim().slice(3).trim().split(/\s+/)[0] || '';
      out.push(`<pre class="code"><code class="language-${esc(lang)}">`);
      fence = true;
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      flushPara(); flushList();
      const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(line);
      i += 1;
      let body = '';
      while (i + 1 < lines.length && /^\s*\|.*\|\s*$/.test(lines[i + 1])) {
        i += 1;
        body += `<tr>${cells(lines[i]).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`;
      }
      out.push(`<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`);
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      flushPara(); flushList();
      const level = h[1].length;
      const id = slug(h[2].replace(/[`*\[\]]/g, ''));
      out.push(`<h${level} id="${esc(id)}">${inline(h[2])}</h${level}>`);
      continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { flushPara(); flushList(); out.push('<hr>'); continue; }
    const bq = line.match(/^\s*&gt;\s?(.*)$/) || line.match(/^\s*>\s?(.*)$/);
    if (bq) { flushPara(); flushList(); out.push(`<blockquote>${inline(bq[1])}</blockquote>`); continue; }
    const ul = line.match(/^\s*[-*]\s+(.+)$/);
    const ol = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ul || ol) {
      flushPara();
      const wanted = ul ? 'ul' : 'ol';
      if (list !== wanted) { flushList(); out.push(`<${wanted}>`); list = wanted; }
      out.push(`<li>${inline((ul || ol)[1])}</li>`);
      continue;
    }
    if (!line.trim()) { flushPara(); flushList(); continue; }
    if (list) {
      // Continuation line of the current list item: keep it inside the <li>.
      const i = out.length - 1;
      if (i >= 0 && out[i].endsWith('</li>')) out[i] = out[i].replace('</li>', ` ${inline(line.trim())}</li>`);
      else out.push(`<li>${inline(line.trim())}</li>`);
      continue;
    }
    para.push(line.trim());
  }
  flushPara(); flushList();
  if (fence) out.push('</code></pre>');
  return out.join('\n');
}

function header(base = './', active = '') {
  const nav = [['index.html', 'Projects'], ['roadmap.html', 'Roadmap'], ['subdomains.html', 'Subdomains'], ['index.html#feedback', 'Feedback']];
  return `<header class="topbar"><a class="brand" href="${base}index.html"><img class="brand-mark" src="${base}assets/nex-logo.svg" alt="NEX" width="38" height="38"><span>NEX <span class="muted">/ OPEN SOURCE</span></span></a><nav aria-label="Main navigation">${nav.map(([href, text]) => `<a${href === active ? ' class="current"' : ''} href="${base}${href}">${text}</a>`).join('')}</nav></header>`;
}

function footer(base = './') {
  return `<footer><a class="brand" href="${base}index.html"><img class="brand-mark" src="${base}assets/nex-logo.svg" alt="NEX" width="32" height="32"><span>NEX <span class="muted">/ OPEN SOURCE</span></span></a><span>${repos.length} repositories. Independent by design.</span><a href="https://github.com/shivang-jindal">GitHub profile ↗</a><span class="copyright">© 2026</span></footer>`;
}

function page(title, body, description, base = './') {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#050805"><meta name="description" content="${esc(description)}"><title>${esc(title)}</title><link rel="icon" type="image/svg+xml" href="${base}assets/nex-logo.svg"><link rel="stylesheet" href="${base}assets/style.css"></head>
<body><a class="skip" href="#main">Skip to content</a>${header(base)}<main id="main">
${body}
</main>${footer(base)}<script src="${base}assets/app.js" defer></script></body>
</html>`;
}

function badge(text, kind = '') { return `<span class="badge ${kind}">${esc(text)}</span>`; }

function factsHtml(r) {
  const p = r.pkg;
  const facts = [
    ['Repository', `<a href="${esc(r.fullName.startsWith('http') ? r.fullName : 'https://github.com/' + r.fullName)}" rel="noopener noreferrer">${esc(r.fullName)} ↗</a>`],
    ['Visibility', r.private ? 'Private' : 'Public'],
    ['Language', r.language || '—'],
    ['License', r.license || (p?.license || '—')],
    ['Stars', String(r.stars)],
    ['Open issues', String(r.openIssues)],
    ['Last updated', r.updated],
    ['Created', r.created],
  ];
  if (r.homepage) facts.splice(1, 0, ['Homepage', `<a href="${esc(r.homepage)}" rel="noopener noreferrer">${esc(r.homepage)} ↗</a>`]);
  if (r.firebaseUrl) facts.splice(2, 0, ['Firebase app', `<a href="${esc(r.firebaseUrl)}" rel="noopener noreferrer">${esc(r.firebaseUrl)} ↗</a>`]);
  if (p) {
    facts.push(['Package', p.name ? `<code>${esc(p.name)}</code>` : '—']);
    if (p.version) facts.push(['Version', esc(p.version)]);
    if (p.bin?.length) facts.push(['Commands', p.bin.map((b) => `<code>${esc(b)}</code>`).join(' ')]);
    if (p.engines?.node) facts.push(['Node', esc(p.engines.node)]);
    if (p.dependencies?.length !== undefined) facts.push(['Runtime deps', String(p.dependencies.length)]);
  }
  if (r.topics?.length) facts.push(['Topics', r.topics.map((t) => `<code>${esc(t)}</code>`).join(' ')]);
  return `<dl class="fact-grid">${facts.map(([k, v]) => `<div class="fact"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

function projectPage(r) {
  const base = '../';
  const catKey = cat(r);
  const readmeBody = r.readme.replace(/^\s*#\s+[^\n]*\n/, ''); // page H1 already shows the name
  const doc = readmeBody.trim()
    ? markdown(readmeBody).replace(/(href|src)="\.\//g, (_, attr) => `${attr}="https://github.com/${r.fullName}/blob/${r.defaultBranch}/`)
    : `<div class="notice">This repository has no README on GitHub yet. The facts below come from the repository metadata.</div>`;
  const others = repos.filter((x) => x.name !== r.name && cat(x) === catKey).slice(0, 4);
  const body = `<section class="detail-hero">
  <div class="wrap detail-hero-inner"><img class="detail-logo" src="../assets/nex-logo.svg" alt="NEX brand mark" width="96" height="96">
  <div><p class="eyebrow"><a href="../index.html">PORTFOLIO</a> / ${esc(CATEGORIES[catKey])}</p><h1>${esc(r.name)}</h1><p class="lead">${esc(tag(r))}</p>
  <div class="badges">${badge(r.private ? 'PRIVATE' : 'PUBLIC', r.private ? 'warn' : 'ok')}${badge(r.language || 'mixed')}${badge(r.license || (r.pkg?.license || 'license n/a'))}${r.stars ? badge(`★ ${r.stars}`) : ''}</div></div></div>
</section>
<div class="wrap detail-layout"><article class="doc"><h2 id="overview">Repository details</h2>${doc}</article>
<aside class="aside"><div class="aside-card"><h2>At a glance</h2>${factsHtml(r)}</div>
<div class="aside-card"><h2>Links</h2><p><a class="button" href="${esc('https://github.com/' + r.fullName)}" rel="noopener noreferrer">Open on GitHub ↗</a></p>${r.homepage ? `<p><a class="button ghost" href="${esc(r.homepage)}" rel="noopener noreferrer">Live app (Pages) ↗</a></p>` : ''}${r.firebaseUrl ? `<p><a class="button ghost" href="${esc(r.firebaseUrl)}" rel="noopener noreferrer">Firebase app ↗</a></p>` : ''}${r.homepage.includes('github.io') ? '<p class="notice small">Pages serves the static frontend. Features that need the Express API or a database need a backend deployment.</p>' : ''}<p><a class="button ghost" href="../index.html">← All repositories</a></p></div>
${others.length ? `<div class="aside-card"><h2>More in ${esc(CATEGORIES[catKey])}</h2><ul class="plain">${others.map((x) => `<li><a href="../projects/${slug(x.name)}.html">${esc(x.name)}</a></li>`).join('')}</ul></div>` : ''}</aside></div>`;
  return page(`${r.name} — NEX Open Source`, body, tag(r), base);
}

function card(r) {
  const sub = `./projects/${slug(r.name)}.html`;
  return `<article class="card" data-category="${cat(r)}"><div class="card-top"><img src="./assets/nex-logo.svg" alt="" width="34" height="34"><span class="cat-label">${esc(CATEGORIES[cat(r)])}</span></div>
<h3><a href="${sub}">${esc(r.name)}</a></h3><p>${esc(tag(r))}</p>
<div class="card-meta">${badge(r.private ? 'PRIVATE' : 'PUBLIC', r.private ? 'warn' : 'ok')}${r.homepage.includes('github.io') ? badge('LIVE') : ''}<span>${esc(r.language || 'mixed')}</span>${r.stars ? `<span>★ ${r.stars}</span>` : ''}</div>
<a class="card-link" href="${sub}">View ${esc(r.name)} project →</a></article>`;
}

function homePage() {
  const pub = repos.filter((r) => !r.private).length;
  const langs = new Set(repos.map((r) => r.language).filter(Boolean)).size;
  const stars = repos.reduce((n, r) => n + r.stars, 0);
  const counts = Object.entries(CATEGORIES).map(([k, label]) => `<button class="chip" data-filter="${k}" aria-pressed="false">${esc(label)} <span>${repos.filter((r) => cat(r) === k).length}</span></button>`).join('');
  const body = `<section class="hero"><div class="wrap hero-inner"><img class="hero-logo" src="./assets/nex-logo.svg" alt="NEX logo — green mark on black hexagon" width="150" height="150"><p class="eyebrow">INDEPENDENT REPOSITORIES / ONE PORTFOLIO</p><h1>NEX</h1><p class="hero-text">Every repository, from command-line tools to research workbenches and the Nexus ecosystem. Each one has its own page, its own history, and its own job.</p>
<div class="hero-actions"><a class="button" href="#projects">Explore all ${repos.length} repositories ↓</a><a class="button ghost" href="#about">About the portfolio</a></div>
<div class="stats"><div><strong>${repos.length}</strong><span>repositories</span></div><div><strong>${pub}</strong><span>public</span></div><div><strong>${langs}</strong><span>languages</span></div><div><strong>${stars}</strong><span>stars</span></div></div></div></section>
<section class="section" id="projects"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">THE COLLECTION</p><h2>Every repository, one place.</h2></div><p>Filter by category, then open a project to read its full repository documentation.</p></div>
<div class="chips" role="group" aria-label="Filter repositories"><button class="chip active" data-filter="all" aria-pressed="true">All <span>${repos.length}</span></button>${counts}</div>
<div class="grid" id="project-grid" aria-live="polite">${repos.map(card).join('')}</div></div></section>
<section class="section band" id="about"><div class="wrap about"><div><img src="./assets/nex-logo.svg" alt="" width="64" height="64"><h2>One identity. Independent projects.</h2></div><p>The NEX mark is shared across every page. The projects are not a single framework: each repository keeps its own scope, CI, issues, license and release path. Private projects are listed here because the portfolio is the index of everything under this account; their code stays private on GitHub.</p></div></section>
<section class="section" id="feedback"><div class="wrap"><p class="eyebrow">FEEDBACK</p><h2>Something missing from a project page?</h2><p>The pages are generated from the repositories themselves. If one is out of date, tell me and I will rebuild it.</p><p><a class="button" href="mailto:s.shivang.jindal@fsksurat.in?subject=NEX%20portfolio%20feedback">Send feedback ↗</a></p></div></section>`;
  return page('NEX Open Source — every repository', body, `The NEX portfolio: ${repos.length} repositories with detailed project pages.`);
}

function subdomainsPage() {
  const lines = repos.map((r) => `- [${r.name}](./projects/${slug(r.name)}.html) → \`${slug(r.name)}.YOUR-DOMAIN.example\` (template: \`cname/${slug(r.name)}.CNAME.example\`)`).join('\n');
  return `# Subdomains and links

Every repository now has a stable GitHub Pages path:

\`\`\`
https://shivang-jindal.github.io/nex-portfolio/projects/<project-slug>.html
\`\`\`

The site also ships a CNAME template for each repository in \`cname/\`. These are
**templates** — GitHub Pages only uses a CNAME when the file is named exactly
\`CNAME\` and the domain's DNS points at GitHub.

## Proposed subdomains

${lines}

## DNS setup (when you own a domain)

1. Add a wildcard CNAME: \`*.YOUR-DOMAIN.example → shivang-jindal.github.io.\`
2. In each repository, enable Pages from \`main\` / root and add its CNAME file
   with the exact hostname from the table above.
3. In this repository, set the custom domain to \`nex-portfolio.YOUR-DOMAIN.example\`
   (or the apex) in Settings → Pages, then check the DNS badge.

Until DNS is configured, use the GitHub Pages paths — they already work.

## Build

Regenerate every page from current GitHub data:

\`\`\`sh
node scripts/fetch-repo-data.mjs   # refresh data/repos.json from GitHub
node build-site.mjs                # rebuild index + all project pages
\`\`\`
`;
}

function readmePage() {
  const rows = repos.map((r) => `| [${r.name}](./projects/${slug(r.name)}.html) | ${cat(r)} | ${r.private ? 'private' : 'public'} | ${r.language || '—'} |`).join('\n');
  return `# NEX Open Source

The NEX brand mark — a green interlocking knot inside a black hexagon — is the
shared identity for all ${repos.length} repositories in this account. Every repository has a
detailed page built from its real GitHub README and metadata.

## All repositories

| Project | Category | Visibility | Language |
|---|---|---|---|
${rows}

## Structure

- \`index.html\` — portfolio home with category filters
- \`projects/\` — one detailed page per repository
- \`assets/\` — shared logo, stylesheet and filter script
- \`data/repos.json\` — GitHub metadata + README text (source of truth)
- \`build-site.mjs\` — regenerates every page
- \`SUBDOMAINS.md\` and \`cname/\` — custom-domain templates
- \`ROADMAP.md\` — release path and maintenance plan

## Rebuild

\`\`\`sh
node build-site.mjs
\`\`\`

The generator escapes all README content, so project documentation cannot inject
markup into the site.
`;
}

function roadmapPage() {
  const body = `<section class="detail-hero"><div class="wrap detail-hero-inner"><img class="detail-logo" src="./assets/nex-logo.svg" alt="NEX brand mark" width="96" height="96"><div><p class="eyebrow">PORTFOLIO / RELEASE PATH</p><h1>Roadmap</h1><p class="lead">Quality gates first, distribution second. Every repository keeps its own scope and release path.</p></div></div></section>
<div class="wrap detail-layout"><article class="doc">
<h2 id="release">Release path</h2>
<div class="table-wrap"><table><thead><tr><th>Step</th><th>What it means</th><th>State</th></tr></thead><tbody>
<tr><td>Verify</td><td>Each project's suite, CLI smoke check and clean package install passed locally; CI is green on all pushed repositories.</td><td><span class="badge">DONE</span></td></tr>
<tr><td>Publish</td><td>The portfolio and public repositories are live. Tagged releases and npm packages await authenticated access.</td><td><span class="badge warn">PENDING</span></td></tr>
<tr><td>Listen</td><td>Collect maintainer feedback, publish contribution paths, and review progress every month.</td><td><span class="badge warn">ONGOING</span></td></tr>
</tbody></table></div>
<h2 id="maintenance">Monthly maintenance</h2>
<p>During the first week of each month:</p>
<ul><li>Review open issues and pull requests in every project.</li><li>Run each package's test suite and supported Node CI matrix.</li><li>Check package/release status, security reports, and stale docs.</li><li>Record completed work, regressions, and the next maintenance focus.</li></ul>
<h2 id="limits">Current limits</h2>
<ul><li>All ${repos.length} repositories are indexed here, including private ones; private code stays on GitHub.</li><li>npm publication, tagged GitHub releases, and provider/network integrations require account access.</li><li>The two occupied npm names are published scoped as <code>@shivang-jindal/ctxc</code> and <code>@shivang-jindal/firstday</code>, with unchanged command names.</li><li>Custom subdomains need a domain you control; GitHub Pages paths work now (see <a href="./SUBDOMAINS.md">Subdomains</a>).</li></ul>
<p><a class="button" href="./index.html">← Browse all repositories</a></p>
</article><aside class="aside"><div class="aside-card"><h2>At a glance</h2>${factsHtml(repos.find((r) => r.name === 'nex-portfolio'))}</div><div class="aside-card"><h2>Source</h2><p><a class="button ghost" href="./ROADMAP.md">Raw roadmap Markdown ↗</a></p><p><a class="button ghost" href="./SUBDOMAINS.md">Subdomain templates ↗</a></p></div></aside></div>`;
  return page('Roadmap — NEX Open Source', body, 'Release path, monthly maintenance and current limits for the NEX portfolio.');
}

function subdomainsPageHtml() {
  const rows = repos.map((r) => `<tr><td><a href="./projects/${slug(r.name)}.html">${esc(r.name)}</a></td><td><code>${slug(r.name)}.YOUR-DOMAIN.example</code></td><td><a href="./cname/${slug(r.name)}.CNAME.example">template ↗</a></td></tr>`).join('');
  const body = `<section class="detail-hero"><div class="wrap detail-hero-inner"><img class="detail-logo" src="./assets/nex-logo.svg" alt="NEX brand mark" width="96" height="96"><div><p class="eyebrow">PORTFOLIO / LINKING</p><h1>Subdomains</h1><p class="lead">Every repository already has a GitHub Pages path. Custom subdomains are prepared as templates, ready for DNS.</p></div></div></section>
<div class="wrap detail-layout"><article class="doc">
<h2 id="paths">Working links today</h2>
<p>Each project page is live at <code>https://shivang-jindal.github.io/nex-portfolio/projects/&lt;project-slug&gt;.html</code>. Use these links now — no DNS needed.</p>
<h2 id="dns">When you own a domain</h2>
<ol><li>Add a wildcard CNAME <code>*.YOUR-DOMAIN.example → shivang-jindal.github.io.</code></li><li>Enable Pages from <code>main</code> / root in the repository that will serve a subdomain.</li><li>Rename the matching <code>cname/&lt;slug&gt;.CNAME.example</code> template to <code>CNAME</code> and place it in that repository.</li><li>Set the custom domain in Settings → Pages and wait for DNS verification.</li></ol>
<h2 id="map">Proposed map</h2>
<div class="table-wrap"><table><thead><tr><th>Project</th><th>Proposed subdomain</th><th>CNAME template</th></tr></thead><tbody>${rows}</tbody></table></div>
<p><a class="button" href="./SUBDOMAINS.md">Full source notes ↗</a></p>
</article><aside class="aside"><div class="aside-card"><h2>At a glance</h2><dl class="fact-grid"><div class="fact"><dt>Working paths</dt><dd>${repos.length}</dd></div><div class="fact"><dt>CNAME templates</dt><dd>${repos.length}</dd></div><div class="fact"><dt>DNS required</dt><dd>Only for custom domains</dd></div></dl></div><div class="aside-card"><h2>Back</h2><p><a class="button ghost" href="./index.html">← All repositories</a></p></div></aside></div>`;
  return page('Subdomains — NEX Open Source', body, 'GitHub Pages paths and prepared CNAME templates for every NEX repository.');
}

// --- write everything ---
mkdirSync(join(root, 'assets'), { recursive: true });
mkdirSync(join(root, 'projects'), { recursive: true });
mkdirSync(join(root, 'cname'), { recursive: true });
writeFileSync(join(root, 'assets', 'nex-logo.svg'), LOGO);
writeFileSync(join(root, 'favicon.svg'), LOGO);
writeFileSync(join(root, 'index.html'), homePage());
writeFileSync(join(root, 'roadmap.html'), roadmapPage());
writeFileSync(join(root, 'subdomains.html'), subdomainsPageHtml());
for (const r of repos) writeFileSync(join(root, 'projects', `${slug(r.name)}.html`), projectPage(r));
writeFileSync(join(root, 'SUBDOMAINS.md'), subdomainsPage());
writeFileSync(join(root, 'README.md'), readmePage());
for (const r of repos) writeFileSync(join(root, 'cname', `${slug(r.name)}.CNAME.example`), `${slug(r.name)}.YOUR-DOMAIN.example\n`);
for (const stale of ['app.js', 'style.css']) {
  try { rmSync(join(root, stale)); } catch { /* already removed */ }
}
console.log(`built ${repos.length + 3} HTML pages + ${repos.length} CNAME templates`);
