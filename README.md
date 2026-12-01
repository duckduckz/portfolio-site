# Portfolio Website

A personal software engineering portfolio showcasing professional experience, technical skills, education and independent software projects.

## Technology Stack

- React
- TypeScript
- Vite
- React Router
- CSS Modules
- Lucide React
- React Icons
- React Resizable Panels
- Vitest
- React Testing Library
- Playwright

## Requirements

- Node.js 24 LTS
- npm
- Git

## Local Development

Install the project dependencies:

```powershell
npm ci
```

Start the development server:

```powershell
npm run dev
```

Open http://localhost:5173 in your browser.

## Code Quality

```powershell
npm run format
npm run lint
npm run typecheck
```

## Unit and Component Tests

```powershell
npm run test
```

Generate a coverage report:

```powershell
npm run test:coverage
```

## End-to-End Tests

Install the required browser binaries:

```powershell
npx playwright install
```

Run the browser tests:

```powershell
npm run test:e2e
```

View the test report:

```powershell
npm run test:e2e:report
```

## Production Build

```powershell
npm run build
npm run preview
```

## Full Quality Check

```powershell
npm run check
```

## Project Structure

- `src/app` — application configuration and routing
- `src/components` — shared components
- `src/features` — portfolio page implementations
- `src/data` — portfolio content
- `src/types` — TypeScript data models
- `src/styles` — global design system
- `src/hooks` — reusable React hooks
- `src/lib` — shared utilities
- `src/test` — test infrastructure
- `public/assets` — illustrations and branding
- `e2e` — browser tests
- `docs` — project documentation

## Development Status

The portfolio is currently under development.

The frontend foundation, automated testing infrastructure,
monochrome design system and strongly typed portfolio
content models have been established.

The next development phase introduces application routing,
shared navigation, reusable UI components and page layouts.

## Author

Yaya Zhang
