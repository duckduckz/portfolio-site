# Portfolio Website

A personal software engineering portfolio showcasing full-stack
development, backend systems, AI applications and independent
software projects.

The website uses a monochrome visual identity with hand-drawn
developer and cat illustrations.

## Features

- continuous scrolling portfolio
- interactive project carousel
- independent editorial project detail pages
- categorized technical skills
- interactive skill constellation
- personal introduction and interests
- configurable contact message submission
- optional downloadable resume
- responsive and keyboard-accessible layouts
- project-specific SEO metadata
- production Docker configuration

## Featured projects

| Project             | Description                                         |
| ------------------- | --------------------------------------------------- |
| CloudBoard Arena    | Real-time multiplayer Gomoku platform               |
| HistoryAssistant    | AI-assisted healthcare analytics internship project |
| CraftPattern AI     | AI-assisted craft pattern application               |
| MTG Rules Assistant | Retrieval-augmented game rules assistant            |
| Invariant Guardian  | AI-assisted software consistency verification       |

HistoryAssistant was developed during an internship at
Televic Healthcare.

Its portfolio entry presents a generalized overview of the
project and my technical contributions. Company source code,
internal data and live demonstrations are not publicly shared.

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

## Optional browser tests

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

Build the production application:

    npm run build

Preview the generated application:

    npm run preview

Verify production asset budgets:

    npm run check:build

## Local production container

Build and start the production Docker environment:

    docker compose up -d --build

The website is available at:

http://127.0.0.1:8081/

Run production HTTP checks:

    npm run smoke:http

Stop the production container:

    docker compose down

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

All five main portfolio sections are implemented.

The application uses a continuous portfolio at the root
route and independent routes for individual project
details.

The primary automated quality checks use Vitest and
React Testing Library.

Production builds generate project-specific HTML entry
documents and configurable SEO metadata.

The compiled application is served through a multi-stage
Docker image using Caddy.

Automated continuous integration and container image
publication are implemented using GitHub Actions
and GitHub Container Registry.

Public deployment to OVHcloud is the next infrastructure
milestone.

## Author

Yaya Zhang
