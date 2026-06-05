# Repository Guidelines

## Project Structure & Module Organization
This is a static presentation project built with Tailwind CSS and copied vendor assets.

- `index.html`: main presentation entry file.
- `src/input.css`: Tailwind input stylesheet.
- `src/fonts.css`: local font imports used by Tailwind output.
- `scripts/copy-assets.js`: copies HTML, fonts, and vendor libraries into `dist/`.
- `dist/`: generated output for deployment (CSS, HTML, and vendored assets).

Keep source edits in `src/`, `scripts/`, and `index.html`; treat `dist/` as build output.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run build:css`: compile and minify Tailwind CSS to `dist/tailwind.css`.
- `npm run build:assets`: copy `index.html` and third-party assets into `dist/`.
- `npm run build`: run full production build (`build:css` + `build:assets`).
- `npm run dev:css`: watch-mode CSS rebuild during editing.

Typical workflow:
1. Edit `index.html` and `src/input.css`.
2. Run `npm run build`.
3. Serve `dist/` with any static server for verification.

## Coding Style & Naming Conventions
- Use 2-space indentation in HTML/CSS/JS.
- Use CommonJS in Node scripts (`require`, `module.exports` style where needed).
- Prefer clear, descriptive function names (`copyIfExists`, `ensureDir`).
- Keep script files small and focused on one task.
- Use kebab-case for CSS-related filenames (e.g., `input.css`), and camelCase for JS identifiers.

## Testing Guidelines
There is no automated test suite yet. Validate changes by rebuilding and manually checking output:

- Run `npm run build` with no errors.
- Confirm expected files exist in `dist/` (e.g., `dist/index.html`, `dist/tailwind.css`, `dist/vendor/...`).
- Open the generated site and verify styles, icons, math rendering, and charts.

If tests are added later, place them under a top-level `tests/` directory and wire them into `package.json` scripts.

## Commit & Pull Request Guidelines
Current history uses short, imperative commit messages (e.g., `Build`, `Add new tool`).

- Prefer `<type>: <short summary>` going forward (example: `build: add KaTeX auto-render asset copy`).
- Keep each commit scoped to one logical change.
- PRs should include: purpose, key files changed, manual verification steps, and screenshots for visible UI updates.
- Link related issues/tasks when available.
