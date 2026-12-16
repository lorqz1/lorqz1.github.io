# Thevan Erlangga (`lorqz1`) — Portfolio

Personal portfolio for **Thevan Erlangga**, a D4 Applied Bachelor student in Computer Engineering Technology (*Teknologi Rekayasa Komputer*) at **IPB University** (Batch 61), showcasing projects across **Hardware & IoT**, **Machine Learning**, **Computer Networks**, and **Web Applications**, along with verified **Cisco** and **Google** certifications.

Live site: **[https://lorqz1.github.io/](https://lorqz1.github.io/)**

---

## Featured Projects & Certifications

- **Projects** ([`/projects/`](https://lorqz1.github.io/projects/)):
  - **COSTMOSYS (Cow Stress Monitoring System)** — ESP32 barn temperature/humidity telemetry, automated sprinkler actuator, and CCTV ML cow stress detection (*Ongoing · Fapet IPB Partnership*).
  - **Telco Customer Churn Prediction** — Calibrated probability ML application on Streamlit with batch CSV scoring, retention rules, and automated tests.
  - **TASKBOT** — IoT pocket assistant for student academic task and daily expense tracking (*Archive*).
  - **Fitkomove** — Web-based fitness tracker with activity logging, BMI calculation, and personalized workout scheduling (*Archive · Semester 3*).
- **Certifications**:
  - Cisco Networking Academy: `CCNP Enterprise: Core Networking (v9)`, `CCNA: Switching, Routing, and Wireless Essentials`, `CCNA: Introduction to Networks`
  - Google: `Gemini Certified University Student` (*Siswa Tersertifikasi Gemini - Universitas*)

---

## Replacing Project Media Placeholders

Each project currently uses clean SVG placeholders in `static/images/projects/`. To add your real photos or demo videos:

1. Place your `.png`, `.jpg`, `.webp`, or `.mp4` files inside `static/images/projects/`.
2. Update the `media` array for the corresponding project in [`src/lib/content/portfolio.ts`](src/lib/content/portfolio.ts):
   - Use `type: 'image'` for photos/screenshots.
   - Use `type: 'video'` for `.mp4`/`.webm` recordings (optionally with `poster`).
3. Commit and push to `main` — GitHub Actions will rebuild and deploy automatically.

---

## Local Development

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript & Svelte checks
npm run check

# Build static output into ./build
npm run build
```
