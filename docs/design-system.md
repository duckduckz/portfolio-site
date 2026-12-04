# Portfolio Design System

## Overview

The portfolio uses a minimalist monochrome editorial design with
hand-drawn developer and cat illustrations.

The interface combines modern typography, white space, thin dividing
lines and carefully positioned sketch artwork.

## Color palette

| Token | Value | Purpose |
|---|---|---|
| `--color-background` | `#ffffff` | Main background |
| `--color-text` | `#0a0a0a` | Primary text |
| `--color-text-secondary` | `#525252` | Supporting text |
| `--color-text-muted` | `#737373` | Muted information |
| `--color-border` | `#d4d4d4` | Decorative dividers |
| `--color-border-strong` | `#a3a3a3` | Strong borders |
| `--color-primary` | `#0a0a0a` | Primary controls |
| `--color-on-primary` | `#ffffff` | Primary control text |

The page background must remain pure white.

Interactive controls must have sufficient visual contrast.

## Typography

The primary font is Inter Variable, self-hosted through Fontsource.

Headings use solid bold typography.

Outlined hero typography is no longer used.

| Element | Desktop maximum size |
|---|---:|
| Hero name | 80px |
| Hero role | 56px |
| Page title | 64px |
| Section title | 40px |
| Panel title | 30px |
| Project title | 28px |
| Body text | 18px |
| Navigation | 16px |
| Technology tags | 14px |

Large heading sizes use responsive CSS clamp values.

Semantic HTML heading levels remain independent from visual typography.

## Layout

The maximum page width is 1440px.

| Viewport | Horizontal gutter | Header height |
|---|---:|---:|
| Mobile | 20px | 72px |
| Tablet | 32px | 80px |
| Desktop | 56px | 88px |

The footer has a minimum height of 70px.

Page layouts must support normal document scrolling when content exceeds
the available viewport height.

## Navigation

The navigation order is:

1. Home
2. Projects
3. Skills
4. About
5. Contact

The active destination uses bold text and a black underline.

The Resume button uses a black background and white text.

### Skills section

Use horizontal category rows with thin dividers.

Use monochrome category icons and compact technology tags.

Related projects use understated text links.

The interactive constellation is optional and must not
replace the default readable skill list.

### About section

Use an editorial composition with personal introduction
and profile facts on the left and illustration on the right.

The interests strip uses a responsive grid with subtle
vertical separators on desktop.

Avoid separate background cards, unnecessary animations
and fixed-height content containers.

### Contact section

The Contact section uses an editorial three-part
desktop composition:

- Message form.
- Direct contact information.
- Monochrome illustration.

Use thin input borders, white backgrounds and a black
primary submission button.

Keep field labels visible and associate validation
messages with their corresponding inputs.

Use text feedback for submission states rather than
decorative notification panels.

The form must preserve user input when submission
fails.

On tablet and mobile screens, content stacks naturally
without horizontal overflow.

The shared portfolio footer remains outside the
Contact section.

## Page composition

Home uses a split introduction and illustration layout.

Projects uses a curved carousel with a larger selected card.

Project details use four synchronized resizable panels.

Skills uses categorized rows and an optional interactive constellation.

About uses personal information and a focus and interests section.

Contact uses a message form, social information and an illustration.

## Illustrations

Illustrations use transparent WebP assets.

Each main page has its own developer illustration.

Project illustrations are stored separately from page illustrations.

Branding and architecture diagrams use SVG.

Images must preserve their intrinsic proportions.

Illustrations must not overlap readable text or interactive controls.

Meaningful images require alternative text.

Decorative images use empty alternative text.

## Components

Primary buttons use a black background and white text.

Secondary buttons use a white background and dark borders.

Technology tags use compact outlined pill shapes.

Project carousel cards use thin dark borders and rounded corners.

Other page sections avoid unnecessary card containers.

## Motion

Animations should support interaction rather than distract from content.

Carousel movement uses CSS transforms.

Skill groups may use subtle floating animations.

Resizable panels respond directly to pointer movement.

Reduced-motion preferences must be respected.

## Accessibility

- preserve semantic headings and landmarks
- provide visible keyboard focus
- provide accessible names for icon controls
- provide keyboard alternatives to pointer interactions
- maintain sufficient text and control contrast
- avoid unintended horizontal page overflow
- keep touch targets comfortably accessible

## Visual restrictions

- no yellow or cream page backgrounds
- no decorative gradients
- no glassmorphism
- no neon effects
- no excessive shadows
- no unnecessary card containers
- no colorful technology icons
- no excessive animation