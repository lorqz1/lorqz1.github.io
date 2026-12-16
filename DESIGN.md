# Design System — Thevan Erlangga (`lorqz1.github.io`)

## Visual World

**Engineering Field Notebook & Schematic Folio** (`seed:52d16fdadde090c9`).
A daylight drafting-vellum surface with high-contrast graphite ink, hairline rules, tabular technical metadata, and a single disciplined PCB-copper terracotta accent. Designed for immediate technical scannability without decorative clutter or client-side JavaScript.

## Color Tokens (`src/app.css`)

| Token | Hex | Role |
|---|---|---|
| `--color-paper` | `#F6F4EF` | Primary page ground (drafting vellum) |
| `--color-surface` | `#EEEAE1` | Secondary band / footer ground |
| `--color-surface-raised` | `#FAF9F6` | Elevated panels & schematic cards |
| `--color-ink` | `#17191C` | Primary headings & body ink |
| `--color-ink-muted` | `#4F545C` | Secondary descriptions & metadata |
| `--color-rule` | `#D8D2C5` | 1px hairline borders & dividers |
| `--color-accent` | `#B84421` | Primary CTA, active signal dot, selection |
| `--color-accent-ink` | `#993518` | High-contrast small accent labels (`≥ 4.5:1`) |

## Typography (Self-Hosted Variable `.woff2` in `static/fonts/`)

- **Display (`--font-display`)**: `Schibsted Grotesk` — geometric, architectural display headings (`tracking: -0.025em` to `-0.03em`).
- **Body (`--font-sans`)**: `Hanken Grotesk` — clean, legible prose and UI labels (`65ch` max measure).
- **Technical Identifiers (`--font-mono`)**: `JetBrains Mono` — strictly for domain codes (`EMB-01`, `NET-02`), credentials (`CCNP`, `CCNA`), status tags, and tabular counts (`tabular-nums`).

## Zero-JS Interactive Architecture

All interactivity is implemented in native HTML and pure CSS in `src/app.css`:
- **Category Filtering**: `#projects-filter` uses radio inputs + `:has(#filter-*:checked)` with `:focus-visible` keyboard rings.
- **Technical Scope Disclosures**: Native `<details class="spec-details">` with `::details-content` + `interpolate-size: allow-keywords` + `transition-behavior: allow-discrete`.
- **Mobile Navigation**: Native HTML `popover` (`#mobile-nav`) with `popovertarget`, light-dismiss, and `@starting-style` entry transition.
- **Scroll Progress Hairline**: `#scroll-progress` driven by CSS `animation-timeline: scroll(root block)` inside `@media (prefers-reduced-motion: no-preference)`.
