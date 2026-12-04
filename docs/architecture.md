# Portfolio Website Architecture

## Overview

The portfolio is a project-focused software engineering website built with
React, TypeScript and Vite.

It presents personal information, technical skills, independent software
projects and contact information.

The frontend remains independent from the applications showcased in the
portfolio.

## Application routing

The portfolio uses a continuous scrolling layout containing five
main sections:

- Home
- Projects
- Skills
- About
- Contact

The main portfolio is served at `/`.

Each section is accessible through a URL fragment such as
`/#projects` or `/#skills`.

The sticky navigation highlights the currently visible section.
Selecting a navigation link scrolls to the corresponding section.

Project details remain independently accessible through
`/projects/:slug`.

Legacy main-page paths redirect to their corresponding sections.

The shared header and footer are owned by RootLayout.

## Architecture approach

The application follows a feature-based architecture.

Page-specific components are organized inside the features directory.

Reusable layout and UI components are organized inside the shared
components directory.

Portfolio content is stored in strongly typed local data files.

## Source structure

- app: application configuration and routing
- components: reusable UI and layout components
- features: individual portfolio pages
- data: portfolio content
- types: shared TypeScript contracts
- styles: global design system
- hooks: reusable React behavior
- lib: shared utility functions
- test: shared testing configuration

## Shared application layout

All pages share the same header and footer.

The header contains branding, navigation and a resume download link.

The footer contains copyright information and verified social links.

The current navigation destination is determined by the application route.

## Interactive features

### Project carousel

Projects are displayed using a data-driven curved carousel.

React state manages the selected project.

CSS transforms manage card positioning, scale and rotation.

Keyboard and pointer interactions support accessible navigation.

### Project details

Each project contains four content panels:

- project overview
- tech stack
- system architecture
- implementation details

The desktop layout supports synchronized horizontal and vertical resizing.

Mobile devices use a vertically stacked layout.

### Skills section

The Skills section uses the centralized skill category data
defined in `src/data/skills.ts`.

The default presentation displays featured technologies
and related project links in semantic category rows.

An optional constellation view exposes the complete
technology collection.

The constellation uses:

- Local React interaction state.
- Deterministic normalized coordinates.
- Pointer events and pointer capture.
- Bounded drag positions.
- Overlap correction after dragging.
- SVG connections and HTML technology labels.
- CSS-based floating motion.
- Keyboard selection and reset controls.
- Reduced-motion support.

Related project references resolve through the centralized
project collection.

### About section

The About section presents the profile introduction,
profile facts and personal interests.

All content is obtained from centralized profile and
interest data.

The section uses responsive CSS Grid and the existing
monochrome illustration assets.

Both Skills and About are rendered within the continuous
portfolio at the root route.

## Contact architecture

The Contact section provides a message form and direct
contact links.

The form collects a name, email address and message.

Contact submission is separated into:

- Contact configuration.
- Input normalization and validation.
- Submission service.
- Form presentation and feedback.

The frontend submits validated messages through a
configured Formspree endpoint using HTTPS.

The receiving service handles message processing,
server-side validation, spam protection and email
notifications.

The form supports loading, success, failure and
unavailable-service states.

Failed submissions preserve the visitor's input.

Private credentials must never be exposed in frontend
configuration.

Direct email, GitHub and LinkedIn links remain available
independently of the form submission service.

The Contact section is rendered within the continuous
portfolio at the root route.

## Content management

Portfolio content is maintained through source-controlled TypeScript files.

Project records distinguish reported, planned and unconfirmed content.

External project links are displayed only when valid URLs are configured.

## Design decisions

- no application database is required for the portfolio
- no user authentication is required
- React Router provides client-side navigation
- React local state manages page interactions
- CSS Modules provide component-specific styling
- transparent WebP assets provide illustrations
- SVG assets provide branding and technical diagrams
- Docker and Caddy provide production static serving

## Deployment architecture

The portfolio is deployed independently from the showcased applications.

A shared Caddy gateway routes public HTTPS traffic to application
containers running on an OVHcloud VPS.

Other projects may use independent services, databases and subdomains.

## Testing strategy

Vitest verifies application logic and content models.

React Testing Library verifies component behavior.

Playwright verifies navigation, browser layout, accessibility and
interactive features.

Production deployment includes smoke tests and rollback procedures.