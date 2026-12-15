# NEX Open Source

The NEX brand mark — a green interlocking knot inside a black hexagon — is the
shared identity for all 30 repositories in this account. Every repository has a
detailed page built from its real GitHub README and metadata.

## All repositories

| Project | Category | Visibility | Language |
|---|---|---|---|
| [atlas-ple-harness](./projects/atlas-ple-harness.html) | research | private | Python |
| [BioSphere](./projects/biosphere.html) | apps | public | TypeScript |
| [Chronos](./projects/chronos.html) | apps | public | TypeScript |
| [claude-forge](./projects/claude-forge.html) | cli | public | TypeScript |
| [CollectFlow](./projects/collectflow.html) | apps | public | TypeScript |
| [ctxc](./projects/ctxc.html) | cli | public | JavaScript |
| [CyberScape](./projects/cyberscape.html) | apps | public | TypeScript |
| [dep-doctor](./projects/dep-doctor.html) | cli | public | JavaScript |
| [dxlint](./projects/dxlint.html) | cli | public | JavaScript |
| [firstday](./projects/firstday.html) | cli | public | JavaScript |
| [issue-radar](./projects/issue-radar.html) | cli | public | JavaScript |
| [leanann](./projects/leanann.html) | cli | public | JavaScript |
| [minrepro](./projects/minrepro.html) | cli | public | JavaScript |
| [NeuralCartographer](./projects/neuralcartographer.html) | apps | public | TypeScript |
| [nex-portfolio](./projects/nex-portfolio.html) | nex | public | HTML |
| [NexGPT](./projects/nexgpt.html) | nex | private | TypeScript |
| [nexhigh-kali](./projects/nexhigh-kali.html) | nex | private | JavaScript |
| [nexhigh-linux](./projects/nexhigh-linux.html) | nex | private | JavaScript |
| [nexus-browser](./projects/nexus-browser.html) | nex | private | TypeScript |
| [node-os](./projects/node-os.html) | nex | private | HTML |
| [proxyforblocksi4](./projects/proxyforblocksi4.html) | nex | private | — |
| [prxyforblocksi-4.0](./projects/prxyforblocksi-4-0.html) | nex | private | HTML |
| [QuantumNexus](./projects/quantumnexus.html) | apps | public | TypeScript |
| [RenewRadar](./projects/renewradar.html) | apps | public | TypeScript |
| [reviewlab](./projects/reviewlab.html) | cli | public | JavaScript |
| [ShipCheck](./projects/shipcheck.html) | apps | public | TypeScript |
| [SiteSentinel](./projects/sitesentinel.html) | apps | public | TypeScript |
| [snipci](./projects/snipci.html) | cli | public | JavaScript |
| [SyncFix](./projects/syncfix.html) | apps | public | TypeScript |
| [syspilot](./projects/syspilot.html) | nex | private | TypeScript |

## Structure

- `index.html` — portfolio home with category filters
- `projects/` — one detailed page per repository
- `assets/` — shared logo, stylesheet and filter script
- `data/repos.json` — GitHub metadata + README text (source of truth)
- `build-site.mjs` — regenerates every page
- `SUBDOMAINS.md` and `cname/` — custom-domain templates
- `ROADMAP.md` — release path and maintenance plan

## Rebuild

```sh
node build-site.mjs
```

The generator escapes all README content, so project documentation cannot inject
markup into the site.
