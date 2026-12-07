# Deployment

## Production architecture

The portfolio is a static React application built with
TypeScript and Vite.

Node.js is used during compilation. Caddy serves the
generated production files without requiring a Node.js
runtime or dedicated database.

The production container listens on internal HTTP port 8080.

A shared public Caddy gateway will handle HTTPS during
VPS deployment.

## Local production environment

Requirements:

- Docker Desktop with Linux containers
- Docker Compose
- Node.js 24 LTS

Build and start the production container:

    docker compose up -d --build

When local build configuration is available:

    docker compose --env-file .env.local up -d --build

The local production website is available at:

http://127.0.0.1:8081/

Inspect the container:

    docker compose ps
    docker compose logs portfolio

Run production HTTP verification:

    npm run smoke:http

Stop the container:

    docker compose down

## Public build configuration

The frontend supports the following public build variables:

- VITE_CONTACT_FORM_ID
- VITE_SITE_ORIGIN

The contact form identifier configures the Formspree
submission endpoint.

The site origin configures canonical URLs, sitemap
generation and production indexing metadata.

An empty site origin produces a non-indexable build.

These values must be supplied before Vite compiles the
application. Changing runtime environment variables does
not update an already compiled frontend.

Private credentials must never be exposed through Vite
environment variables.

## Resume document

The optional public resume is available at:

/assets/documents/resume.pdf

The resume button is enabled only when the PDF exists
during compilation.

The local PDF is currently excluded from Git.

A clean checkout or registry build without the PDF
will produce a disabled resume button.

Only an approved public document may be included in
the public asset directory.

## Production verification

The HTTP smoke checks validate:

- server availability
- homepage and project detail routes
- legacy route redirects
- trailing slash normalization
- HTTP 404 responses
- security headers
- generated bundle caching
- robots and sitemap configuration
- resume availability

The smoke checks do not submit real contact messages.

Actual contact delivery and browser behavior must be
verified separately.

## VPS deployment

Public domain configuration, HTTPS, shared Docker
networking and remote container deployment are handled
during Phase 18.# Deployment

## Continuous integration and image publication

GitHub Actions verifies code quality, unit tests,
production compilation and Docker HTTP behavior.

Successful main-branch workflows publish verified
container images to GitHub Container Registry.

Registry:

    ghcr.io/duckduckz/portfolio-site

Published images use versioned tags and can be deployed
using immutable image digests.

Private registry access requires appropriate package
permissions.

Local registry verification uses host port 8081 and
container port 8080.

The SMOKE_EXPECT_RESUME environment variable allows
HTTP checks to verify images built without the local
resume document.

## Production architecture

The portfolio is a static React application built with
TypeScript and Vite.

Node.js is used during compilation. Caddy serves the
generated production files without requiring a Node.js
runtime or dedicated database.

The production container listens on internal HTTP port 8080.

A shared public Caddy gateway will handle HTTPS during
VPS deployment.

## Local production environment

Requirements:

- Docker Desktop with Linux containers
- Docker Compose
- Node.js 24 LTS

Build and start the production container:

    docker compose up -d --build

When local build configuration is available:

    docker compose --env-file .env.local up -d --build

The local production website is available at:

http://127.0.0.1:8081/

Inspect the container:

    docker compose ps
    docker compose logs portfolio

Run production HTTP verification:

    npm run smoke:http

Stop the container:

    docker compose down

## Public build configuration

The frontend supports the following public build variables:

- VITE_CONTACT_FORM_ID
- VITE_SITE_ORIGIN

The contact form identifier configures the Formspree
submission endpoint.

The site origin configures canonical URLs, sitemap
generation and production indexing metadata.

An empty site origin produces a non-indexable build.

These values must be supplied before Vite compiles the
application. Changing runtime environment variables does
not update an already compiled frontend.

Private credentials must never be exposed through Vite
environment variables.

## Resume document

The optional public resume is available at:

/assets/documents/resume.pdf

The resume button is enabled only when the PDF exists
during compilation.

The local PDF is currently excluded from Git.

A clean checkout or registry build without the PDF
will produce a disabled resume button.

Only an approved public document may be included in
the public asset directory.

## Production verification

The HTTP smoke checks validate:

- server availability
- homepage and project detail routes
- legacy route redirects
- trailing slash normalization
- HTTP 404 responses
- security headers
- generated bundle caching
- robots and sitemap configuration
- resume availability

The smoke checks do not submit real contact messages.

Actual contact delivery and browser behavior must be
verified separately.

## VPS deployment

Public domain configuration, HTTPS, shared Docker
networking and remote container deployment are handled
during Phase 18.