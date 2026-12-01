# Portfolio Website Architecture

## Overview

The portfolio is a frontend-only application built with React,
TypeScript and Vite.

The application displays professional experience, technical skills,
education, project details and contact information.

## Architecture approach

The source code follows a feature-based architecture.

Page-specific components are organized inside the features directory.
Reusable components are organized inside the shared components
directory.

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

## Design decisions

- no backend is required for version one
- no database is required
- portfolio content is maintained through source-controlled data files
- illustrations are served as static WebP assets
- SVG is used for branding and technical diagrams
- CSS Modules are used for component-specific styles
- React Router provides client-side navigation
- Docker and Caddy provide the production serving environment
