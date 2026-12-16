# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

SvelteKit (Svelte 5 + TypeScript) + Tailwind CSS v4 (static prerendered with interactive client-side JS) hosted on GitHub Pages

## Users

- **Primary:** Technical recruiters, engineering leads, and research/industry collaborators evaluating an undergraduate Computer Engineering candidate for internships, applied IoT/networking roles, or ML engineering collaborations.
- **Secondary:** Academic peers, Fapet IPB / IPB University partners, and fellow developers inspecting project demos, photos/videos, repositories, and certifications.

## Product Purpose

Present Thevan Erlangga's applied engineering projects and verified certifications across Hardware & IoT, Machine Learning, Computer Networks, and Web Applications in a distinctive, interactive portfolio at `https://lorqz1.github.io/`.

## Positioning

Unlike generic software-only developer portfolios, this site demonstrates full-stack physical-to-digital engineering breadth: ESP32 sensor-and-actuator systems paired with CCTV ML inference (COSTMOSYS), probability-calibrated ML tooling with automated tests (Telco Customer Churn Prediction), IoT student productivity hardware (TASKBOT), and enterprise networking credentials (CCNA through CCNP Enterprise Core Networking v9).

## Operating Context

Visitors arrive from GitHub (`lorqz1`), email signatures, resumes, or direct links on desktop or mobile browsers. The site is prerendered as a static multi-page SvelteKit build (`/` and `/projects/`) with lightweight client-side interactivity and deployed to GitHub Pages.

## Capabilities and Constraints

- **Two-page structure:** Home (`/`) with Hero + Profile Snapshot, Featured Projects, Skills, Education & Certifications, and Contact; plus `/projects/` for full project case details, media galleries (photos & videos), and domain filtering.
- **Project media slots:** Every project supports real photos and videos (pre-populated with clean placeholders in `static/images/projects/` ready for drop-in replacement) plus a lightbox viewer.
- **Interactive UX:** Domain filter chips, issuer filter tabs for certifications, light/dark theme toggle, copy-to-clipboard contact actions, and responsive mobile navigation.
- **Language:** Full English, with accurate translations of Indonesian project/certificate descriptions and preserved proper nouns (`IPB University`, `Fapet IPB`, `Teknologi Rekayasa Komputer`, `Angkatan 61`, `Pekanbaru, Riau`, `Siswa Tersertifikasi Gemini - Universitas`).

## Brand Commitments

- **Owner:** Thevan Erlangga (`lorqz1`)
- **Voice:** Clear, technical, grounded, and direct — no inflated claims or filler.
- **Aesthetic Constraint:** Minimalist engineering blueprint / lab folio character inspired by clean technical spec sheets, with Thevan's own Mineral Lab & PCB Emerald visual identity.

## Evidence on Hand

- **Projects (4):** COSTMOSYS (`https://costmosys.firebaseapp.com/`, `https://github.com/makhdanramadhan-ui/COSTMOSYS`), Telco Customer Churn Prediction (`https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/`, `https://github.com/makhdanramadhan-ui/Machine-Learning-Project`), TASKBOT (`https://lyla.web.id/`, `https://github.com/izerhaf7/lyla-agent`), Fitkomove (`https://fitkomove.aamrusydiana.my.id/`, `https://github.com/Hekalekal/Fitkomove-Web`).
- **Education:** IPB University, Vocational School — Teknologi Rekayasa Komputer (D4 Applied Bachelor in Computer Engineering Technology), `2024 – Present · Angkatan 61`.
- **Certifications (4):** Cisco Networking Academy (`CCNA: Introduction to Networks`, `CCNA: Switching, Routing, and Wireless Essentials`, `CCNP Enterprise: Core Networking (v9)`) and Google (`Gemini Certified University Student` / `Siswa Tersertifikasi Gemini - Universitas`).
- **Contact:** `erlanggathevan9@gmail.com`, `https://github.com/lorqz1`, `+6281268629442`, Pekanbaru, Riau.

## Product Principles

1. **Projects & certifications first:** Lead with real engineering builds, media proof, and verified credentials.
2. **Intentional interactivity:** Every JS-powered control (filters, lightbox, theme toggle, copy) directly serves scannability and inspection.
3. **Truthful scope:** Only list verified skills, coursework, projects, and certifications; clearly distinguish ongoing, live, and archived work.

## Accessibility & Inclusion

Semantic HTML5 landmarks, keyboard-operable interactive controls (`aria-pressed`, `<dialog>` lightbox with `Escape` and arrow-key navigation), visible focus indicators, WCAG AA contrast in both light and dark modes, and `prefers-reduced-motion` support.
