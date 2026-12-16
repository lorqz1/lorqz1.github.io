# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

SvelteKit + Pure Tailwind CSS v4 (static prerendered, zero client-side JS) hosted on GitHub Pages

## Users

- **Primary:** Technical recruiters, engineering leads, and research/industry collaborators evaluating an undergraduate Computer Engineering candidate for internships, applied IoT/networking roles, or ML engineering collaborations.
- **Secondary:** Academic peers, Fapet IPB / IPB University partners, and fellow developers inspecting project repositories, live demos, and certifications.

## Product Purpose

Present Thevan Erlangga's applied engineering work across Hardware & IoT, Machine Learning, Computer Networks, and Web Applications in a fast, scannable, static portfolio hosted at `https://lorqz1.github.io/`. Success means a visitor can verify his degree program, core projects (with live demos and source repos), Cisco & Google certifications, and direct contact channels within seconds.

## Positioning

Unlike generic software-only developer portfolios, this site demonstrates full-stack physical-to-digital engineering breadth: ESP32 sensor-and-actuator systems paired with CCTV ML inference (COSTMOSYS), probability-calibrated ML tooling with automated tests (Telco Customer Churn Prediction), IoT student productivity hardware (TASKBOT), and enterprise networking credentials (CCNA through CCNP Enterprise Core Networking v9).

## Operating Context

Visitors arrive from GitHub (`lorqz1`), email signatures, resumes, or direct links on desktop or mobile browsers. The site is built as a static, zero-client-JavaScript bundle (`csr = false`, `prerender = true`) and served via GitHub Pages.

## Capabilities and Constraints

- **Five required sections:** Home, Projects, Skills, Education (including Certifications), and Contact.
- **Strict Zero-JS runtime:** No client-side JavaScript bundles or hydration; all interactivity (category filtering, disclosure panels, mobile navigation, scroll indicators) must work via native HTML and pure CSS.
- **Language:** Full English, with accurate translations of Indonesian project/certificate descriptions and preserved proper nouns (`IPB University`, `Fapet IPB`, `Teknologi Rekayasa Komputer`, `Angkatan 61`, `Pekanbaru, Riau`, `Siswa Tersertifikasi Gemini - Universitas`).
- **Performance & Hosting:** Static output in `build/` with `.nojekyll`, deployed via GitHub Actions to `https://lorqz1.github.io/`.

## Brand Commitments

- **Owner:** Thevan Erlangga (`lorqz1`)
- **Voice:** Clear, technical, grounded, and direct — no inflated claims or filler.
- **Aesthetic Constraint:** Modern and minimalist with a distinct personal engineering character.

## Evidence on Hand

- **Projects (4):** COSTMOSYS (`https://costmosys.firebaseapp.com/`, `https://github.com/makhdanramadhan-ui/COSTMOSYS`), Telco Customer Churn Prediction (`https://machine-learning-project-u8yovshrqrc5tm5s2y2qto.streamlit.app/`, `https://github.com/makhdanramadhan-ui/Machine-Learning-Project`), TASKBOT (`https://lyla.web.id/`, `https://github.com/izerhaf7/lyla-agent`), Fitkomove (`https://fitkomove.aamrusydiana.my.id/`, `https://github.com/Hekalekal/Fitkomove-Web`).
- **Education:** IPB University, Vocational School — Teknologi Rekayasa Komputer (D4 Applied Bachelor in Computer Engineering Technology), `2024 – Present · Angkatan 61`.
- **Certifications (4):** Cisco Networking Academy (`CCNA: Introduction to Networks`, `CCNA: Switching, Routing, and Wireless Essentials`, `CCNP Enterprise: Core Networking (v9)`) and Google (`Gemini Certified University Student` / `Siswa Tersertifikasi Gemini - Universitas`).
- **Contact:** `erlanggathevan9@gmail.com`, `https://github.com/lorqz1`, `+6281268629442`, Pekanbaru, Riau.

## Product Principles

1. **Proof before prose:** Every project links directly to its repository and live/archived demo, with concrete technical scope.
2. **Zero-JS resilience:** Native HTML semantics and modern CSS carry all interaction without fragile client scripts.
3. **Truthful scope:** Only list verified skills, coursework, projects, and certifications; clearly distinguish ongoing, live, and archived work.

## Accessibility & Inclusion

Semantic HTML5 landmarks, keyboard-operable native controls (`<details>`, radio labels, `popover`), visible focus indicators, WCAG AA contrast, and `prefers-reduced-motion` support.
