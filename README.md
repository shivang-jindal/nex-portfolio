# NEX Open Source

A small portfolio of nine independent command-line tools for open source
contributors and maintainers. Each tool has its own repository, CI, issues and
release path — they are not parts of one framework.

## The collection

| Repository | What it does |
|---|---|
| [leanann](https://github.com/shivang-jindal/leanann) | Hybrid BM25 + product-quantized ANN vector search over a disk-paged HNSW graph with a RAM budget |
| [ctxc](https://github.com/shivang-jindal/ctxc) | Compiles a repository into a committed `.ctx/` map with a staleness gate |
| [snipci](https://github.com/shivang-jindal/snipci) | Runs code snippets in documentation as a CI gate |
| [issue-radar](https://github.com/shivang-jindal/issue-radar) | Ranks open issues by the probability of an actual merge |
| [dxlint](https://github.com/shivang-jindal/dxlint) | Grades contributor experience and suggests concrete fixes |
| [firstday](https://github.com/shivang-jindal/firstday) | Takes a contributor from checkout to a verified first-day handoff card |
| [dep-doctor](https://github.com/shivang-jindal/dep-doctor) | Triages dependency upgrades and runs the test work before maintainer review |
| [minrepro](https://github.com/shivang-jindal/minrepro) | Shrinks a failing input into a minimal, reproducible case |
| [reviewlab](https://github.com/shivang-jindal/reviewlab) | Builds a personal review profile and emits cautious, explainable first-pass findings |

All nine are zero-dependency Node.js (>= 20) CLIs licensed under Apache-2.0.

## Site

`index.html`, `style.css` and `app.js` are a dependency-free static landing page;
`ROADMAP.md` records the release path and monthly maintenance plan. GitHub Pages
serves the `main` branch root. To preview locally:

```sh
python -m http.server 8000
# open http://localhost:8000
```

## Feedback

Use the feedback link on the site or email s.shivang.jindal@fsksurat.in.
For security reports, use the `SECURITY.md` in the relevant project repository.
