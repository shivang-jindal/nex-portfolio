# Subdomains and links

Every repository now has a stable GitHub Pages path:

```
https://shivang-jindal.github.io/nex-portfolio/projects/<project-slug>.html
```

The site also ships a CNAME template for each repository in `cname/`. These are
**templates** — GitHub Pages only uses a CNAME when the file is named exactly
`CNAME` and the domain's DNS points at GitHub.

## Proposed subdomains

- [atlas-ple-harness](./projects/atlas-ple-harness.html) → `atlas-ple-harness.YOUR-DOMAIN.example` (template: `cname/atlas-ple-harness.CNAME.example`)
- [BioSphere](./projects/biosphere.html) → `biosphere.YOUR-DOMAIN.example` (template: `cname/biosphere.CNAME.example`)
- [Chronos](./projects/chronos.html) → `chronos.YOUR-DOMAIN.example` (template: `cname/chronos.CNAME.example`)
- [claude-forge](./projects/claude-forge.html) → `claude-forge.YOUR-DOMAIN.example` (template: `cname/claude-forge.CNAME.example`)
- [CollectFlow](./projects/collectflow.html) → `collectflow.YOUR-DOMAIN.example` (template: `cname/collectflow.CNAME.example`)
- [ctxc](./projects/ctxc.html) → `ctxc.YOUR-DOMAIN.example` (template: `cname/ctxc.CNAME.example`)
- [CyberScape](./projects/cyberscape.html) → `cyberscape.YOUR-DOMAIN.example` (template: `cname/cyberscape.CNAME.example`)
- [dep-doctor](./projects/dep-doctor.html) → `dep-doctor.YOUR-DOMAIN.example` (template: `cname/dep-doctor.CNAME.example`)
- [dxlint](./projects/dxlint.html) → `dxlint.YOUR-DOMAIN.example` (template: `cname/dxlint.CNAME.example`)
- [firstday](./projects/firstday.html) → `firstday.YOUR-DOMAIN.example` (template: `cname/firstday.CNAME.example`)
- [issue-radar](./projects/issue-radar.html) → `issue-radar.YOUR-DOMAIN.example` (template: `cname/issue-radar.CNAME.example`)
- [leanann](./projects/leanann.html) → `leanann.YOUR-DOMAIN.example` (template: `cname/leanann.CNAME.example`)
- [minrepro](./projects/minrepro.html) → `minrepro.YOUR-DOMAIN.example` (template: `cname/minrepro.CNAME.example`)
- [NeuralCartographer](./projects/neuralcartographer.html) → `neuralcartographer.YOUR-DOMAIN.example` (template: `cname/neuralcartographer.CNAME.example`)
- [nex-portfolio](./projects/nex-portfolio.html) → `nex-portfolio.YOUR-DOMAIN.example` (template: `cname/nex-portfolio.CNAME.example`)
- [NexGPT](./projects/nexgpt.html) → `nexgpt.YOUR-DOMAIN.example` (template: `cname/nexgpt.CNAME.example`)
- [nexhigh-kali](./projects/nexhigh-kali.html) → `nexhigh-kali.YOUR-DOMAIN.example` (template: `cname/nexhigh-kali.CNAME.example`)
- [nexhigh-linux](./projects/nexhigh-linux.html) → `nexhigh-linux.YOUR-DOMAIN.example` (template: `cname/nexhigh-linux.CNAME.example`)
- [nexus-browser](./projects/nexus-browser.html) → `nexus-browser.YOUR-DOMAIN.example` (template: `cname/nexus-browser.CNAME.example`)
- [node-os](./projects/node-os.html) → `node-os.YOUR-DOMAIN.example` (template: `cname/node-os.CNAME.example`)
- [proxyforblocksi4](./projects/proxyforblocksi4.html) → `proxyforblocksi4.YOUR-DOMAIN.example` (template: `cname/proxyforblocksi4.CNAME.example`)
- [prxyforblocksi-4.0](./projects/prxyforblocksi-4-0.html) → `prxyforblocksi-4-0.YOUR-DOMAIN.example` (template: `cname/prxyforblocksi-4-0.CNAME.example`)
- [QuantumNexus](./projects/quantumnexus.html) → `quantumnexus.YOUR-DOMAIN.example` (template: `cname/quantumnexus.CNAME.example`)
- [RenewRadar](./projects/renewradar.html) → `renewradar.YOUR-DOMAIN.example` (template: `cname/renewradar.CNAME.example`)
- [reviewlab](./projects/reviewlab.html) → `reviewlab.YOUR-DOMAIN.example` (template: `cname/reviewlab.CNAME.example`)
- [ShipCheck](./projects/shipcheck.html) → `shipcheck.YOUR-DOMAIN.example` (template: `cname/shipcheck.CNAME.example`)
- [SiteSentinel](./projects/sitesentinel.html) → `sitesentinel.YOUR-DOMAIN.example` (template: `cname/sitesentinel.CNAME.example`)
- [snipci](./projects/snipci.html) → `snipci.YOUR-DOMAIN.example` (template: `cname/snipci.CNAME.example`)
- [SyncFix](./projects/syncfix.html) → `syncfix.YOUR-DOMAIN.example` (template: `cname/syncfix.CNAME.example`)
- [syspilot](./projects/syspilot.html) → `syspilot.YOUR-DOMAIN.example` (template: `cname/syspilot.CNAME.example`)

## DNS setup (when you own a domain)

1. Add a wildcard CNAME: `*.YOUR-DOMAIN.example → shivang-jindal.github.io.`
2. In each repository, enable Pages from `main` / root and add its CNAME file
   with the exact hostname from the table above.
3. In this repository, set the custom domain to `nex-portfolio.YOUR-DOMAIN.example`
   (or the apex) in Settings → Pages, then check the DNS badge.

Until DNS is configured, use the GitHub Pages paths — they already work.

## Build

Regenerate every page from current GitHub data:

```sh
node scripts/fetch-repo-data.mjs   # refresh data/repos.json from GitHub
node build-site.mjs                # rebuild index + all project pages
```
