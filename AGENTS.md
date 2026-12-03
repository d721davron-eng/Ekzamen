# Repository Guidelines

## Project Structure and Module Organization

This repository is a React and Vite demo for sharing state with `useContext`. The entry point is `src/main.jsx`, which mounts `App` in React Strict Mode. `src/App.jsx` owns the shared name state and provides it through `src/UserContext.jsx`. `src/Navbar.jsx` updates the name, and `src/Profile.jsx` displays it. Keep related UI and context modules in `src/`. Put assets imported by components in `src/assets/` and static files served directly by Vite in `public/`.

## Build and Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the Vite development server with hot reload.
- `npm run lint` checks the code with Oxlint using `.oxlintrc.json`.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the production bundle locally after a build.

## Coding Style and Naming Conventions

Use two-space indentation, ES module imports, and function components. Use PascalCase for component and context names and their filenames, such as `Profile.jsx` and `UserContext.jsx`. Match the quote and semicolon style of the file you edit. Call hooks at the top level of components and keep context consumers inside their provider.

## Testing

The project currently has no automated test runner or coverage threshold. Run lint and build before submitting a change. For changes to shared state, open the development server and confirm that the navbar and profile initially show Ali. Click the name-change button and verify that both update to Vali.

## Commits and Pull Requests

Use short, imperative commit subjects, such as “Fix profile name updates.” In pull requests, describe what changed and how you verified it. Link a related issue when available and include a screenshot for visible UI changes.
