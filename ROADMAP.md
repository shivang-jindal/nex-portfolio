# NEX Open Source portfolio roadmap

This portfolio previews nine separate command-line projects. Every repository keeps its own scope, release, and contribution path.

## Release path
1. **Verify locally** — run each project’s own suite, CLI smoke check, and clean package install.
2. **Publish** — create and push repositories, confirm CI, then publish with npm trusted publishing or a repository secret. Never commit credentials.
3. **Listen** — capture maintainer feedback, prioritize issues, publish contribution guidance, and post a monthly status note.

## Monthly maintenance
During the first week of each month:
- Review open issues and pull requests in every project.
- Run each package’s test suite and supported Node CI matrix.
- Check package/release status, security reports, and stale docs.
- Record completed work, regressions, and the next maintenance focus.

## Current limits
- The nine source repositories are public and the Phase 3 changes are pushed with green CI. Tagged GitHub releases and npm publication are still pending, as are provider/network integrations that require account access.
- ctxc and firstday use scoped npm names because their unscoped names are already occupied. Their CLI executable names remain unchanged.
- Source links on the preview page point at the public repositories; verify them again after the Phase 3 push.