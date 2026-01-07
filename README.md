# Prev-Ques — React/Vite Practice

## Description
Small React app for practice and interview questions. Includes example components demonstrating props and conditional rendering — for example, the `UserProfileCard` component displays admin-only controls when the `role` prop is `"admin"`.

## Features
- Reusable React components (profile card, etc.)
- Conditional UI (admin-only controls)
- Built with Vite for fast development and builds

## Tech Stack
- React
- Vite
- Node.js / npm (or yarn / pnpm)

## Project Structure (relevant)
- Prev-Ques/01-Q/src/components/UserProfileCard.jsx
- Component styles: Prev-Ques/01-Q/src/components/UserProfileCard.css

## Setup
1. Install dependencies:
```bash
npm install
```
2. Run development server:
```bash
npm run dev
```
3. Build for production:
```bash
npm run build
```
4. Preview production build:
```bash
npm run preview
```

## Usage
Import and use the example component:
```jsx
import UserProfileCard from './src/components/UserProfileCard.jsx';

<UserProfileCard
  name="Alex"
  email="a@example.com"
  role="admin"
  onManageUsers={() => {}}
/>
```

## `UserProfileCard` Props
- `name` (string) — user name
- `email` (string) — user email
- `role` (string) — pass `"admin"` to show admin UI; any other value shows regular user UI
- `onManageUsers` (function) — callback invoked when the Manage Users button is clicked

## Development Notes
- The `UserProfileCard` uses `if/else` variables for conditional rendering to keep JSX clearer than inline ternary or `&&` expressions.
- Styles for components are colocated with components (see the file links above).

## Contributing
Fork the repo, create a feature branch, make focused changes, and open a pull request. Keep commits small and descriptive.

## License
MIT — replace with your preferred license if different.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
