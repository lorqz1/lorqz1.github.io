# Design System — Thevan Erlangga (`lorqz1.github.io`)

## Visual World

**Mineral Lab & PCB Emerald Folio** (`seed:029622669ebb603a`).
A two-page engineering portfolio (`/` and `/projects/`) built on a `28px` PCB solder-pad dot-grid canvas, pairing clean technical snapshot cards with `#0F1D18` letterboxed project media frames and interactive Svelte 5 controls.

## Color Tokens (`src/app.css`)

| Token | Light Mode | Dark Mode | Role |
|---|---|---|---|
| `--bg` | `#EFF4F1` | `#0B1310` | Page ground + 28px dot grid |
| `--surface` | `#F9FBFA` | `#111D18` | Elevated folio cards & header |
| `--surface-alt` | `#E2ECE7` | `#172720` | Secondary pills & hover fills |
| `--ink` | `#0F1D18` | `#EDF5F1` | Primary headings & body ink |
| `--ink-muted` | `#465B53` | `#9AB3A8` | Secondary descriptions & labels |
| `--border` | `#C8DAD2` | `#233A30` | 1px card & divider borders |
| `--accent` | `#0B6B4F` | `#34D399` | Primary CTA, active filters, monogram |
| `--accent-ink` | `#085A42` | `#6EE7B7` | High-contrast text links & tags |
| `--media-bg` | `#0F1D18` | `#070D0B` | Letterbox frame for project photos/videos |

## Typography (Self-Hosted Variable `.woff2` in `static/fonts/`)

- **Display (`--font-display`)**: `Bricolage Grotesque` — architectural display headings and monogram.
- **Body (`--font-sans`)**: `Hanken Grotesk` — crisp prose and UI controls.
- **Mono (`--font-mono`)**: `JetBrains Mono` — strictly for tech tags, status badges, and certification codes (`CCNP`, `CCNA`, `GEMINI`).
