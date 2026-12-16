# Thevan Erlangga (`lorqz1`)

Personal portfolio built with SvelteKit and Tailwind CSS, hosted on GitHub Pages at [https://lorqz1.github.io/](https://lorqz1.github.io/).

## Included Sections

- **Home (`/`)**: Introduction, profile snapshot, featured project cards with domain filtering, technical skills, IPB University education, Curriculum Vitae (view and download PDF), Cisco and Google certificate PDFs, and contact links.
- **Projects (`/projects/`)**: Technical scope, live demo and repository links, category filters, and photo or video galleries with a lightbox viewer.

## Repository Assets

- `static/cv/`: One-page resume PDF (`CV_Thevan_Erlangga.pdf`).
- `static/certs/`: Certificate PDFs linked from the Education & Certifications section.
- `static/images/projects/`: Project screenshots, hardware photos, and video poster frames.
- `src/lib/content/portfolio.ts`: Single source of truth for profile info, projects, skills, certifications, CV, and contact channels.

## Local Development

```powershell
npm install
npm run dev
npm run check
npm run build
```
