# Thevan Erlangga (`lorqz1`)

Personal portfolio built with SvelteKit and Tailwind CSS, hosted on GitHub Pages at [https://lorqz1.github.io/](https://lorqz1.github.io/).

## Included Sections

- **Home (`/`)**: Introduction, profile snapshot, featured project cards with domain filtering, technical skills, IPB University education, Cisco and Google certifications, and contact links.
- **Projects (`/projects/`)**: Detailed technical notes, live demo and repository links, category filters, and photo or video galleries with a lightbox viewer.

## Updating Project Photos and Videos

Placeholder SVGs live in `static/images/projects/`. To replace them with real media:

1. Add your `.png`, `.jpg`, `.webp`, or `.mp4` files to `static/images/projects/`.
2. Update the `media` array for the project in [`src/lib/content/portfolio.ts`](src/lib/content/portfolio.ts) (`type: 'image'` or `type: 'video'`).
3. Commit and push to `main`. GitHub Actions builds and deploys the updated site automatically.

## Local Development

```powershell
npm install
npm run dev
npm run check
npm run build
```
