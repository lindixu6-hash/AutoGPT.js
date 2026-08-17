# Public Recovery Baseline

This fork-only branch demonstrates a reviewable, non-sensitive recovery path for
the long-unmaintained application code.

## Reproducible checks

- Node.js 18.20.8 and npm 9.9.4
- `npm ci` against the committed lockfile
- Prisma client generation without a database migration or seed
- ESLint, TypeScript, Vitest, and the Remix production build
- read-only GitHub Actions permissions and full commit SHA action pins

## Production boundary

The historical Fly.io deployment workflow is intentionally excluded from this
recovery branch. CI does not read repository secrets, authenticate to a
registry, publish an image, deploy an application, migrate a database, seed
data, or access a hosted service.

The server-side proxy remediation remains in a separate private branch so that
security details are not disclosed before the owner confirms a review channel.

This zero-Star fork does not inherit the upstream repository's Stars, users, or
history of adoption. It is recovery evidence only and does not imply maintainer
status.
