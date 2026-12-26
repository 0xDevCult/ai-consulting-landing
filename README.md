# ai-consulting-landing

Source of the DevCult landing site at https://devcult.io. The site is static and built with
Astro and Tailwind CSS. GitHub Actions deploys `main` to GitHub Pages.

## Setup

1. Install the Node.js version from `.nvmrc`: `nvm use`.
2. Install the dependencies: `npm ci`.
3. Install [prek](https://github.com/j178/prek) and the Git hooks: `prek install`.

## Commands

| Command                | Action                                     |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Starts the development server.             |
| `npm run build`        | Builds the site into `dist/`.              |
| `npm run preview`      | Serves `dist/` on `http://127.0.0.1:4321`. |
| `npm run verify`       | Runs all checks (see below).               |
| `prek run --all-files` | Runs the Git hooks on all tracked files.   |

`npm run verify` runs these steps in sequence and stops at the first failure:

1. `lint`: source lint (`scripts/lint-source.mjs`).
2. `check`: `astro check`.
3. `build`: strict build (`scripts/build-strict.mjs`).
4. `check:dist`: checks on the built pages (`scripts/check-dist.mjs`).
5. `test:e2e`: Playwright tests with axe.
6. `test:lh`: Lighthouse CI.

CI runs `prek` and `npm run verify` on each pull request and on each push to `main`.
