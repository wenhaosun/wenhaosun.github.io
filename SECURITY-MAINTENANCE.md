# Website dependency maintenance

GitHub Pages publishes `master` from the repository root using its Jekyll build.
The checked-in `_site` directory is a historical build, not the deployment
source. The source site includes a checked-in browser bundle, so updating the
npm lockfile alone is insufficient: rebuild and commit `assets/js` too.

## Build and audit

Use Node 24 (`.nvmrc`) and Ruby 3.3 with Bundler 2.6.9:

```sh
npm ci --ignore-scripts
npm audit --audit-level=low
npm run build
bundle install
gem install bundler-audit --version 0.9.3 --no-document
bundler-audit check --update
JEKYLL_ENV=production bundle exec jekyll build --safe --destination /tmp/website
```

`npm run build` rebuilds the browser JavaScript. Jekyll compiles the site's Sass;
the upstream theme's separate CSS scripts were not included in this repository.
The theme component prereleases remain pinned to preserve their existing API.
Do not upgrade those prereleases or Bokeh's serialized plot independently
without testing their consuming pages.

The build/security workflow runs on pull requests and changes to `master` with
read-only repository permissions. It checks the complete npm dependency tree,
the Ruby lockfile, a reproducible browser bundle, and a safe Jekyll build.
Dependabot's configuration groups security updates by ecosystem and disables
routine version-update PRs; GitHub's separate security-update setting must
remain enabled. The configuration does not dismiss or suppress security alerts.

## Vendored libraries

See [vendored browser assets](docs/vendor-assets.md) for versions, provenance,
and update instructions. Root package audits do not cover standalone or inline
browser libraries. Check the homepage, navigation, math rendering, the band-gap
plot, and the ternary-nitride map after a browser-library update.

Unused upstream development manifests and lockfiles have been removed from
vendored distributions. Runtime assets and licenses remain. Do not recreate
these development graphs just to install a browser distribution.
