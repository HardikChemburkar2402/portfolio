# Hardik Chemburkar — AI / ML Engineer & Data Scientist Portfolio

[![Live Site](https://img.shields.io/badge/Live-hardikchemburkar.com-1d4ed8?style=flat-square&logo=cloudflare&logoColor=white)](https://hardikchemburkar.com)
[![Japanese Mode](https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E%E7%89%88-%2Fjp%2F-dc2626?style=flat-square)](https://hardikchemburkar.com/jp/)
[![Deploy to GitHub Pages](https://github.com/HardikChemburkar2402/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/HardikChemburkar2402/portfolio/actions/workflows/deploy.yml)
[![React 18](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite 6](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)

Bilingual (**English** primary ↔ **日本語** toggle) portfolio built for recruiters and hiring managers across global and Japanese tech companies. Designed so visitors understand my technical impact, production AI/ML track record, visa readiness, and communication profile within the first 10 seconds.

- **Production URL (English):** https://hardikchemburkar.com/
- **Production URL (日本語 / Japanese Mode):** https://hardikchemburkar.com/jp/
- **AI Discovery Manifest (`llms.txt`):** https://hardikchemburkar.com/llms.txt

---

## Key Highlights

- **Dual-Persona EN ↔ 日本語 Experience:** One-click language switcher (with `?lang=jp` deep-link support) that adapts not only copy, but also typography (`Inter` / `Noto Sans JP`), layout rhythm, and Japan-specific recruiter facts (JLPT preparation / Daily Conversation, Visa Sponsorship readiness, CoE availability).
- **Scroll & Touch Cinematic Hero:** GPU-composited `ease-out` hero sequence over a custom Tokyo dusk skyline with poster typography (`HARDIK CHEMBURKAR / ハーディク・チェンブルカル`) that transitions smoothly into the recruiter summary on desktop scroll/wheel or mobile touch.
- **16 Filterable Projects (STAR + Engineering Deep-Dives):** Multi-tag filterable showcase covering GenAI / LLMs, Computer Vision, MLOps & Data Engineering, and Analytics. Each project opens a dedicated **Read in detail** drawer with full architecture, technical decisions, validation results, and key takeaways in both English and Japanese.
- **3 Official Downloadable Resumes:** Direct one-click downloads for my English Resume, Japanese **職務経歴書 (Shokumu Keirekisho)**, and Japanese **履歴書 (Rirekisho)** — all stamped with a clickable `hardikchemburkar.com` link.
- **Credentials & Graduate Competitions:** Highlights the **Oracle Cloud Infrastructure 2025 Certified Data Science Professional** badge and M.Sc. competitions in Neural Networks and Statistical NLP.
- **Japan-Ready Contact Hub:** Direct Gmail (`hardikchemburkar@gmail.com`), Google Meet scheduling, GitHub, LinkedIn, and **LINE** QR code + direct invite link.
- **Ambient Japanese BGM & Tactile UI:** Self-hosted traditional Japanese instrumental BGM playing subtly at **20% volume** by default with volume/pause controls, paired with concentric pond-ripple tactile buttons.
- **Mobile-First Scalability:** Verified across `320px`, `375px`, `390px`, `430px`, and desktop viewports with zero horizontal overflow and iOS safe-area support.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 6 (with Build-Time SSR Pre-Rendering), Custom CSS Design Tokens |
| **Testing & QA** | Vitest, React Testing Library, jsdom (`40` automated unit, asset & accessibility tests) |
| **Hosting & DNS** | GitHub Actions → GitHub Pages + Cloudflare Custom Domain (`hardikchemburkar.com`) |
| **Design & Media** | Custom Nano Banana 3 visual assets, self-hosted HTML5 MP3 audio, pypdf-stamped PDFs |

---

## Project Structure

```text
portfolio/
├── .github/workflows/deploy.yml   # CI/CD: install → test → build → GitHub Pages deploy
├── public/
│   ├── CNAME                      # Custom domain binding (hardikchemburkar.com)
│   ├── assets/
│   │   ├── audio/                 # Self-hosted ambient Japanese instrumental BGM
│   │   ├── backgrounds/           # Tokyo dusk anime-editorial skyline backdrop
│   │   ├── badges/                # OCI 2025 Data Science credential badge
│   │   ├── contact/               # LINE QR code
│   │   ├── portrait/              # Transparent cutout & studio portrait assets
│   │   └── thumbs/                # 16 bespoke project thumbnails
│   └── resumes/                   # English Resume, 職務経歴書, and 履歴書 PDFs
├── src/
│   ├── components/                # Header, Hero, SkillsMatrix, ProjectsSection, ProjectDrawer,
│   │                              # CompetitionsSection, CredentialsSection, ContactSection,
│   │                              # AmbientMusicPlayer, Footer
│   ├── data/                      # profileData.js, projectsData.js, projectDeepDives.js
│   ├── hooks/                     # useLocale.js, usePondRipple.js
│   ├── styles/                    # tokens.css, global.css, sections.css
│   └── test/                      # 10 Vitest suites (40 tests covering UI, i18n, assets & a11y)
├── index.html                     # Canonical, OpenGraph & Google Fonts metadata
└── vite.config.js                 # Relative base ('./') for custom domain & Pages parity
```

---

## Local Development & Testing

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start local dev server
npm run dev

# Run full automated test suite (40 tests across 10 files)
npm test

# Production build & local preview
npm run build
npm run preview
```

---

## Release History & Update Log

### v2.5 — Build-Time SSG Pre-Rendering, Dedicated `/jp/` Route, Entity SEO & IndexNow *(Latest)*
- Added build-time static HTML pre-rendering (`scripts/prerender.mjs` + `src/entry-server.jsx`) outputting full crawlable HTML for both `/` (English) and `/jp/` (Japanese) so Google, Bing, Yahoo Japan, DuckDuckGo, and AI search engines index 100% of portfolio content without JavaScript.
- Upgraded Entity Home JSON-LD (`Person`, `ProfilePage`, `WebSite`, flagship `SoftwareSourceCode` projects, and `ScholarlyArticle` publications), added `public/llms.txt` for AI search discovery, and created a `1200×630` OpenGraph card (`og-preview.jpg`).
- Added automated **IndexNow** verification key + post-deploy GitHub Actions ping to instantly notify Bing, Yahoo, DuckDuckGo, Yandex, and Naver on every release.

### v2.4 — Custom Domain Launch, Shamisen BGM & Repository Documentation
- Replaced background track with a traditional Japanese shamisen, taiko, and flute instrumental (`tokyo-ambient-theme.mp3`) looping seamlessly at **20% volume** by default.
- Connected custom Cloudflare domain **`https://hardikchemburkar.com`** (`www` CNAME + apex `A` records) to GitHub Pages with HTTPS enforcement.
- Replaced legacy design-handoff README with full project documentation and release changelog.

### v2.3 — Official Stamped Resumes, Custom Domain Prep & Production Merge (`5c0cec2`)
- Integrated all three finalized resumes (`Hardik_Chemburkar_Resume.pdf`, `Hardik_Chemburkar_Resume_Shokumu_Keirekisho.pdf`, `Hardik_Chemburkar_Resume_Rirekisho.pdf`) and stamped clickable `hardikchemburkar.com` links into every header.
- Added `public/CNAME`, switched Vite to relative `base: './'`, added canonical/OpenGraph tags, and updated `.github/workflows/deploy.yml` to run automated tests prior to every GitHub Pages deployment.
- Merged `feat/japan-market-v2` into `main` with `40/40` passing tests and `0` npm audit vulnerabilities.

### v2.2.2 — Scroll/Touch Hero Transition & Smartphone Optimization (`cafaa8c`)
- Lowered default BGM volume from 40% to **20%** for a more subtle ambient listening experience.
- Converted the cinematic hero transition to respond naturally to **desktop scroll/wheel** and **mobile touch/tap**.
- Hardened responsive layout across `320px–430px` smartphone viewports (`viewport-fit=cover`, scrollable header nav pills, `16px` zoom-safe inputs, compact sticky drawer header, and safe-area footer clearance).

### v2.2.1 — Self-Hosted HTML5 BGM & Hero Typography Alignment (`cb7bf2d`, `9c71ddb`)
- Replaced YouTube iframe audio (which privacy browsers like Brave block) with a self-hosted HTML5 `<audio>` player with gesture-unlock fallback.
- Elevated poster typography into the upper skyline above the portrait torso and anchored the cutout flush to the `580px` cinema frame.

### v2.2 — 16 Engineering Deep-Dives, Ease-Out Cinema & Tactile Ripple UI (`216827e`)
- Authored 16 bespoke bilingual (EN & JP) engineering case studies (`projectDeepDives.js`) inside the **Read in detail** drawer, moving beyond repetitive STAR summaries.
- Upgraded the hero intro to a 4-beat `ease-out` GPU-composited cinematic transition and added concentric pond-ripple micro-interactions (`usePondRipple.js`).

### v2.1 — Tokyo Anime-Editorial Backdrop, Manga Accents & LINE Contact (`c38a978`)
- Introduced the static Tokyo dusk skyline backdrop, 3-stage hero reveal, subtle manga-inspired typographic emphasis, and LINE QR contact integration.
- Simplified section headings and action labels (`Projects`, `Read in detail`) and cleared all security/dependency audit checks.

### v2.0 — Japan-Market Dual-Persona Rebuild (`2bdf916` → `a51aaef`)
- Architected the bilingual **EN ↔ 日本語** design system with `?lang=jp` URL persistence, 10-second recruiter summary, skills matrix, 16-project multi-tag STAR showcase, graduate competition highlights, OCI 2025 Data Science badge, and automated Vitest + RTL test suite.
- Resolved mobile horizontal overflow, modal focus trapping, and image/asset optimization.

### v1.0 — Initial Portfolio & GitHub Pages Foundation (`764b42a` → `587ca91`)
- Established initial portfolio design system, React/Vite implementation, resume download wiring, and GitHub Actions Pages deployment pipeline.

---

## License

© Hardik Chemburkar. All rights reserved.
