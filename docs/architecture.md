# Portfolio Website Architecture

## Overview

The portfolio is a project-focused software engineering website built with
React, TypeScript and Vite.

It presents personal information, technical skills, independent software
projects and contact information.

The frontend remains independent from the applications showcased in the
portfolio.

## Application routes

| Route | Page |
|---|---|
| `/` | Home |
| `/projects` | Projects |
| `/projects/:slug` | Project details |
| `/skills` | Skills |
| `/about` | About |
| `/contact` | Contact |
| `*` | Not found |

The website contains five main navigation destinations.

All individual project details reuse the same dynamic page component.

Professional experience and education are presented through the public
resume rather than separate website pages.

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

### Skills

The default skills view uses categorized horizontal rows.

An optional interactive view presents draggable skill groups and
expandable technology constellations.

## Contact architecture

The portfolio frontend submits contact messages through a configured
contact endpoint.

The delivery provider will be selected during contact implementation.

Private email credentials must never be exposed in frontend code.

The receiving service is responsible for validation, spam protection
and email delivery.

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