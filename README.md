# Portfolio Website

A personal software engineering portfolio showcasing full-stack
development, backend systems, AI applications and independent
software projects.

The website uses a monochrome visual identity with hand-drawn
developer and cat illustrations.

## Planned features

- five independent navigation pages
- interactive project carousel
- dynamic project detail routes
- synchronized resizable project panels
- categorized technical skills
- optional interactive skill constellations
- personal introduction and interests
- contact message submission
- downloadable resume
- responsive and accessible layouts

## Featured projects

- CloudBoard Arena
- CraftPattern AI
- MTG Rules Assistant
- Invariant Guardian

Project descriptions distinguish existing functionality from planned
or unconfirmed functionality.

## Technology stack

- React
- TypeScript
- Vite
- React Router
- CSS Modules
- Lucide React
- React Icons
- Vitest
- React Testing Library
- Playwright

## Requirements

- Node.js 24 LTS
- npm
- Git

## Local development

Install dependencies:

```powershell
npm ci
```

Start the development server:

```powershell
npm run dev
```

Open http://localhost:5173 in your browser.

## Quality checks

```powershell
npm run format
npm run check
```

## Unit and component tests

```powershell
npm run test
npm run test:coverage
```

## Browser tests

Install browser binaries:

```powershell
npx playwright install
```

Run the tests:

```powershell
npm run test:e2e
```

Open the test report:

```powershell
npm run test:e2e:report
```

## Production build

```powershell
npm run build
npm run preview
```

## Project structure

- `src/app`: application configuration and routing
- `src/components`: shared components
- `src/features`: page implementations
- `src/data`: portfolio content
- `src/types`: TypeScript contracts
- `src/styles`: design system
- `src/hooks`: reusable React behavior
- `src/lib`: shared utilities
- `src/test`: testing infrastructure
- `public/assets`: illustrations and branding
- `scripts`: development utilities
- `e2e`: browser tests
- `docs`: technical documentation

## Development status

The frontend foundation, testing infrastructure, monochrome design
system and strongly typed content models have been established.

The foundation has been migrated to the updated five-page portfolio
design.

The next development phase introduces application routing,
shared navigation, reusable UI components and page layouts.

The interactive pages and production deployment remain planned.

## Author

Yaya Zhang
