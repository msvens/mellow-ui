# Releasing

Apps install this package from a git tag. The process is the same as in `schack-se-sdk`, whose
RELEASE.md has the full history behind these two rules:

- **`dist/` is committed and there is no `prepare` script.** pnpm blocks build scripts for packages
  installed from git, so the tag must contain the built files. If `prepare` exists, pnpm tries to run
  it even when `dist/` is there. SvelteKit templates add one by default; don't bring it back.
- **Never tag a merge commit.** pnpm may then fall back to git over SSH, which fails in CI. The release
  script always tags a fresh commit.

## Feature PRs

Don't bump the version or commit `dist/`. Add a line under `## Unreleased` in CHANGELOG.md.
`pnpm check` rebuilds `dist/`; once it is tracked, `git restore dist` discards that.

## Cutting a release

From a clean `main` in sync with origin:

```bash
pnpm release X.Y.Z
```

It runs `pnpm check`, sets the version (also in README's install command), renames `## Unreleased`, commits with `dist/`, and tags. It
does not push: review with `git show`, then run the push command it prints.

Until 1.0, a breaking change bumps the minor version.

## CI

Every PR and push to `main`: type check, lint, test, package build with publint, example app build.

It also installs the package in a new app that shows every example in COMPONENTS.md, and checks that
the app type checks, builds and has the components' styles. To run that here:
`pnpm build:package && pnpm check:install`.

Tags also check the committed `dist/` before the build overwrites it, and install the tag from GitHub
in the same way.
