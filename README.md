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

The frontend foundation and V2 design migration are complete.

The application includes five independent navigation destinations,
dynamic project routes and a shared responsive header and footer.

The Home page is implemented with the updated hero illustration,
professional introduction and engineering highlights.

Projects, Skills, About and Contact currently use temporary page
implementations.

The next development phase introduces the interactive Projects carousel.

## Author

Yaya Zhang
