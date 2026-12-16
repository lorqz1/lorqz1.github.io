# Thevan Erlangga (`lorqz1`) — Portfolio

Personal portfolio for **Thevan Erlangga**, a D4 Applied Bachelor student in Computer Engineering Technology (*Teknologi Rekayasa Komputer*) at **IPB University** (Batch 61), showcasing work across **Hardware & IoT**, **Computer Networks**, **Machine Learning**, and **Web Engineering**.

Live site: **[https://lorqz1.github.io/](https://lorqz1.github.io/)**

---

## Architecture Highlights

- **100% Zero Client-Side JavaScript**: Built with **SvelteKit** (`prerender = true`, `csr = false`) and `@sveltejs/adapter-static`. The compiled `build/` directory contains zero `.js` bundles and zero `<script>` tags.
- **Pure Tailwind CSS v4 + Modern CSS**:
  - **Domain Filter (`#projects-filter`)**: Pure-CSS radio inputs + `:has(:checked)` selector.
  - **Expandable Technical Scope**: Native `<details>` / `<summary>` with `::details-content` and `interpolate-size: allow-keywords`.
  - **Mobile Drawer**: Native HTML `popover` (`popovertarget`) with `@starting-style` transitions and Escape/light-dismiss.
  - **Scroll Progress Indicator**: Compositor-only CSS `animation-timeline: scroll(root block)` guarded by `@supports` and `prefers-reduced-motion`.
- **Self-Hosted Variable Fonts**: `Schibsted Grotesk`, `Hanken Grotesk`, and `JetBrains Mono` served directly from `static/fonts/` with zero external font requests.
- **Deep-Module Structure**:
  - `src/lib/content/portfolio.ts` — Single typed source of truth for profile, projects, skills, education, certifications, and contact channels.
  - `src/lib/components/Icon.svelte` — Unified inline SVG icon primitive.
  - `src/lib/components/{Header,Hero,Projects,Skills,Education,Contact}.svelte` — Focused, single-purpose section modules.

---

## Featured Content

- **Projects**:
  - **COSTMOSYS** — ESP32 barn telemetry + automated sprinkler actuator + CCTV ML cow stress detection (*Ongoing · Fapet IPB Partnership*).
  - **Telco Customer Churn Prediction** — Probability-calibrated Streamlit ML app with batch CSV scoring and automated tests.
  - **TASKBOT** — IoT pocket assistant for student academic task and daily expense tracking (*Archive*).
  - **Fitkomove** — Web-based fitness tracker with activity logging, BMI calculation, and personalized scheduling (*Archive · Sem 3*).
- **Certifications**:
  - Cisco Networking Academy: `CCNA: Introduction to Networks`, `CCNA: Switching, Routing, and Wireless Essentials`, `CCNP Enterprise: Core Networking (v9)`
  - Google: `Gemini Certified University Student` (*Siswa Tersertifikasi Gemini - Universitas*)

---

## Local Development

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript & Svelte diagnostics
npm run check

# Build static output into ./build
npm run build

# Preview production build
npm run preview
```

---

## Deployment (GitHub Pages)

Pushing to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which runs `npm run check`, builds the static site into `build/`, verifies zero `<script>` tags in `build/index.html`, and deploys to GitHub Pages. `static/.nojekyll` ensures `_app/` CSS assets are served cleanly.
