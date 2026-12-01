# Portfolio Design System

## Overview

The portfolio uses a minimalist, monochrome and editorial visual identity.

The design relies on typography, black-and-white illustrations, generous white space and thin dividing lines rather than decorative cards, gradients or shadows.

## Design Principles

- Maintain a consistent white background.
- Use black as the primary text and interactive color.
- Use neutral gray for supporting information and dividers.
- Prefer semantic HTML, CSS Grid and Flexbox.
- Use CSS Modules for component-specific styles.
- Avoid unnecessary visual containers and decorations.
- Keep animations subtle and optional.

## Color Palette

| Token | Value | Purpose |
|---|---|---|
| `--color-background` | `#ffffff` | Main background |
| `--color-text` | `#0a0a0a` | Primary text |
| `--color-text-secondary` | `#525252` | Supporting text |
| `--color-text-muted` | `#737373` | Muted information |
| `--color-border` | `#d4d4d4` | Dividers |
| `--color-border-strong` | `#a3a3a3` | Strong borders |
| `--color-primary` | `#0a0a0a` | Primary controls |
| `--color-on-primary` | `#ffffff` | Primary control text |

Light decorative borders should not be the only visual indicator of an interactive control.

## Typography

The primary font is Inter Variable, self-hosted through Fontsource.

Font weights:

- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extra bold: 800

Desktop maximum font sizes:

| Element | Font Size |
|---|---:|
| Hero name | 80px |
| Hero role | 44px |
| Page title | 64px |
| Section title | 40px |
| Project title | 28px |
| Body text | 18px |
| Navigation | 16px |
| Technology tags | 14px |

Large heading sizes are responsive and defined using CSS clamp.

Visual typography classes are separated from semantic HTML heading levels.

Outlined text uses CSS text stroke with a readable fallback.

## Layout

The maximum page container width is 1440px, including horizontal padding.

| Viewport | Horizontal Padding | Header Height |
|---|---:|---:|
| Mobile | 20px | 72px |
| Tablet | 32px | 80px |
| Desktop | 56px | 88px |

Responsive layout changes occur at 768px and 1024px.

Individual features may introduce content-driven breakpoints when necessary.

## Spacing

The spacing system is based primarily on four-pixel increments.

Shared spacing values are defined in tokens.css.

Components should reuse spacing tokens rather than introduce arbitrary values unnecessarily.

## Components

Primary buttons use a black background and white text.

Secondary buttons use a white background and dark border.

Technology tags use compact outlined pill shapes.

Navigation uses text links with a clear active underline.

Project entries use grid layouts and thin separators instead of large decorative cards.

Skills and experience use semantic lists and structured rows.

## Illustrations

Illustrations use transparent WebP assets.

Branding and architecture diagrams use SVG.

Illustrations must remain responsive and preserve their intrinsic aspect ratio.

Meaningful images must include appropriate alternative text. Decorative images should use empty alternative text.

## Accessibility

- Preserve semantic headings and landmarks.
- Maintain visible keyboard focus.
- Respect reduced-motion preferences.
- Respect browser text scaling.
- Support high-contrast forced-color environments.
- Avoid horizontal overflow on small screens.
- Provide accessible names for interactive controls.
- Preserve meaningful list and table semantics.

## Animations

Animations are optional and limited to short transitions and simple entrance effects.

Resizable panels must respond immediately to pointer and keyboard interaction.

Reduced-motion preferences disable optional animations and transitions.

## Stylesheet Organization

| File | Responsibility |
|---|---|
| tokens.css | Shared visual values |
| reset.css | Browser normalization |
| typography.css | Heading and text styles |
| global.css | Document-wide appearance and behavior |
| utilities.css | Shared layout helpers |
| animations.css | Optional motion and transitions |

Feature-specific styles are defined using CSS Modules colocated with the corresponding React components.

## Testing

Playwright verifies responsive padding, horizontal overflow, font loading and the monochrome color scheme.

Automated accessibility checks are maintained alongside manual keyboard and responsive testing.

## Development Rules

- Use four-space indentation.
- Keep code comments short and lowercase.
- Prefer reusable design tokens.
- Keep page-specific CSS inside the corresponding feature.
- Avoid adding unnecessary UI dependencies.
- Verify formatting, linting, type checking and tests before committing.