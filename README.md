# Movie Website

Movie listings, search, and details use The Movie Database (TMDB). The browser calls `/api/tmdb` on the same site; the Netlify Function reads `TMDB_READ_ACCESS_TOKEN` at runtime. Configure it with a TMDB API Read Access Token in the Functions scope. Do not store the token in the repository or prefix it with `VITE_`, which exposes it to the browser.

For local development, run `npm ci` and `netlify dev --port 8889` with the token available in the local Netlify Dev context. Running plain Vite does not serve the movie API.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
