# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Backend Connection (Spring Boot)

This frontend is configured to call a Spring Boot backend.

1. Create a `.env` file in the project root using `.env.example`.
2. Keep these values (or update to match your backend endpoint mappings):

```env
VITE_API_BASE_URL=http://localhost:2025/api/auth
VITE_LOGIN_ENDPOINT=/student/login
VITE_REGISTER_ENDPOINT=/student/register
```

3. Start backend and frontend:

```bash
npm run dev
```

Set `VITE_API_BASE_URL` to the auth controller root, then update `VITE_LOGIN_ENDPOINT` and `VITE_REGISTER_ENDPOINT` to match the controller mapping. For the current backend, the frontend calls `/student/login` and `/student/register` under `http://localhost:2025/api/auth`.

Note: If you call backend with an absolute URL like `http://localhost:2025`, ensure CORS is enabled in Spring Boot for your frontend origin (usually `http://localhost:5173`).
