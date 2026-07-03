# Onesmus Wane — Portfolio

Personal portfolio of **Onesmus Wane**, Backend Engineer based in Nairobi, Kenya.  
Specialising in Laravel, PHP, REST APIs, and scalable backend systems. Currently building AI-powered products.

Live: [onesmuswane.netlify.app](https://onesmuswane.netlify.app)

---

## Stack

| Layer     | Technology                                                                         |
| --------- | ---------------------------------------------------------------------------------- |
| Framework | Nuxt 4 (`app/` directory structure)                                                |
| UI        | Vue 3 Composition API (`<script setup lang="ts">`)                                 |
| Styling   | Tailwind CSS v4 via `@tailwindcss/vite` (CSS-first `@theme {}` config)             |
| Language  | TypeScript throughout                                                              |
| Rendering | SSR — server-side rendered, homepage pre-rendered at build time                    |
| Animation | CSS keyframes + Vue `<Transition>` + `IntersectionObserver` — no animation library |
| API       | Nitro server route (`server/api/github.ts`) proxies GitHub API with 5-min cache    |

---

## Project Structure

```
portfolio/
├── app/
│   ├── assets/css/
│   │   └── main.css                   # Tailwind entry, @theme colour tokens, custom keyframes
│   ├── components/
│   │   ├── AppAnimatedBar.vue         # Reusable animated progress bar (0 → value on mount)
│   │   ├── TheNav.vue                 # Sticky nav — anchor links, GitHub/LinkedIn icons, Resume button
│   │   ├── TheHero.vue                # Headline, personal summary, 3 CTA buttons, stat grid
│   │   ├── TheNowStatus.vue           # Currently Building card — AI POS project + live tech stack
│   │   ├── TheMetricTicker.vue        # Scrolling experience / industry / specialism ticker
│   │   ├── TheImpactMetrics.vue       # 6 animated achievement cards (patients, hospitals, uptime…)
│   │   ├── TheCaseStudies.vue         # 5-project grid — all open engineering case study modal
│   │   ├── TheCaseStudyModal.vue      # Engineering case study: Challenge → Architecture → Impact
│   │   ├── TheSkillsMatrix.vue        # 4-category skills with animated proficiency bars
│   │   ├── TheEngineeringChallenges.vue # 3 real engineering problems with Problem/Solution/Result
│   │   ├── TheGitHubActivity.vue      # Featured repos + recent commit feed from GitHub API
│   │   ├── TheEngineeringPhilosophy.vue # Core quote + 5 expanded engineering principles
│   │   ├── TheEngineeringLog.vue      # 7 Architecture Decision Records (ADRs) with modal detail
│   │   ├── TheADRModal.vue            # Teleport modal for full ADR writeup
│   │   ├── TheBuildingInPublic.vue    # Week-by-week AI POS build journal (done/active/planned)
│   │   ├── TheStackTerminal.vue       # Terminal-style full tech stack display
│   │   ├── TheQuarterlyTargets.vue    # 3-level accordion: Year → Quarter → Targets
│   │   ├── TheParallelSystems.vue     # Off-screen ops: apiculture, poultry, horticulture
│   │   └── TheFooter.vue              # Contact links + Download Resume
│   ├── composables/
│   │   └── useInView.ts               # IntersectionObserver composable — fires once, then disconnects
│   ├── pages/
│   │   └── index.vue                  # Root page — SEO, JSON-LD schemas, component assembly
│   └── types/
│       └── adr.ts                     # TypeScript interfaces for ADR data
├── server/
│   └── api/
│       └── github.ts                  # GitHub API proxy — featured repos + commit feed, 5-min cache
├── public/
│   ├── resume.pdf                     # CV — linked from nav, hero, and footer
│   ├── robots.txt
│   ├── sitemap.xml
│   └── og-image.png                   # 1200×630px social sharing image
└── nuxt.config.ts                     # Global head, Tailwind vite plugin, prerender rule
```

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # SSR production build
npm run preview    # Preview production build locally
npm run generate   # Fully static output (Netlify / GitHub Pages)
```

---

## Environment Variables

| Variable       | Required | Purpose                                                              |
| -------------- | -------- | -------------------------------------------------------------------- |
| `GITHUB_TOKEN` | Optional | GitHub personal access token. Without it: 60 req/hour (public API). With it: 5,000 req/hour + pinned repo support via GraphQL. |

Create a `.env` file at the project root:

```
GITHUB_TOKEN=ghp_your_token_here
```

---

## Key Patterns

### Scroll-triggered animations

`useInView.ts` wraps `IntersectionObserver` and flips an `isInView` ref the first time the element enters the viewport, then disconnects. Used in every major section for staggered entrance animations.

### Architecture diagram nodes

`TheCaseStudyModal.vue` renders `ArchNode[]` as a vertical flow diagram — full-width boxes with a left colour-accent stripe per layer type (`frontend` / `api` / `auth` / `data` / `infra` / `ai` / `service`), connected by CSS `↓` arrow connectors.

### GitHub API proxy with static fallbacks

`server/api/github.ts` fetches live data for 5 curated repos. If a repo is private or the API is unreachable, a static fallback (name, description, language) is returned so the section always renders. Live data (stars, forks, last updated) enriches the display when repos are public.

### Modals

`TheCaseStudyModal.vue` and `TheADRModal.vue` use `<Teleport to="body">` with body scroll lock and Escape-key close, both gated with `import.meta.client`.

### Animated proficiency bars

`TheSkillsMatrix.vue` animates bar width from `0%` to `skill.pct%` via CSS transition, triggered by `isInView`. Delay is staggered per category and per skill: `${ci * 80 + si * 40}ms`.

### Building in Public journal

`TheBuildingInPublic.vue` renders a `JournalEntry[]` array as a timeline. Entry `status` controls visual treatment: `done` (blue dot), `active` (green pulsing dot, highlighted card), `planned` (zinc dot, dimmed, dashed border). Update the entries array to log weekly progress.

---

## Sections

| Section                | Component                  | Notes                                                                    |
| ---------------------- | -------------------------- | ------------------------------------------------------------------------ |
| Navigation             | `TheNav`                   | Sticky, anchor-linked, Resume button                                     |
| Hero                   | `TheHero`                  | Backend Engineer positioning, personal summary, 3 CTAs, stat grid        |
| Currently Building     | `TheNowStatus`             | AI-Powered POS Platform — stack + features in progress                   |
| Metric Ticker          | `TheMetricTicker`          | 5+ years · Healthcare · Automotive · Agritech                            |
| Impact Metrics         | `TheImpactMetrics`         | 53K+ patients, 350+ hospitals, 50+ insurance partners, ~99.9% uptime     |
| Case Studies           | `TheCaseStudies`           | My 1Health, IMS, Premax Autocare, Tej Printbrands, Farm Ecosystem        |
| Skills & Proficiency   | `TheSkillsMatrix`          | Backend / Frontend / Cloud & Infra / Currently Exploring — animated bars |
| Engineering Challenges | `TheEngineeringChallenges` | Azure Blob storage, API timeouts, TimescaleDB — Problem/Solution/Result  |
| GitHub Activity        | `TheGitHubActivity`        | 5 featured repos + recent public commit feed                             |
| Engineering Philosophy | `TheEngineeringPhilosophy` | Core quote + 5 expanded principles (Scalable, Boring Tech, etc.)         |
| Architecture Decisions | `TheEngineeringLog`        | 7 real ADRs with full context, tradeoffs, and consequences               |
| Engineering Journal    | `TheBuildingInPublic`      | AI POS build log — weekly done/active/planned timeline                   |
| Stack Terminal         | `TheStackTerminal`         | Terminal-style full tech stack                                           |
| Quarterly Targets      | `TheQuarterlyTargets`      | 3-level accordion, colour-coded by performance band                      |
| Parallel Systems       | `TheParallelSystems`       | Apiculture, poultry, horticulture off-screen operations                  |
| Footer                 | `TheFooter`                | Email, GitHub, LinkedIn, Download Resume                                 |

---

## SEO

- `useSeoMeta` — title, description, Open Graph, Twitter Card
- Three JSON-LD schemas: `Person`, `WebSite`, `ProfilePage`
- Canonical URL, keyword meta, `robots: index, follow, max-image-preview:large`
- `robots.txt` and `sitemap.xml` in `/public`

**Domain update:** find-and-replace `onesmuswane.netlify.app` across the project — it appears in `index.vue`, `sitemap.xml`, and `robots.txt`.

---

## Deployment

**Node.js SSR (Railway, Render, VPS):**

```bash
npm run build
node .output/server/index.mjs
```

**Fully static (Netlify, Vercel, GitHub Pages):**

```bash
npm run generate
```

The GitHub API server route deploys as a Netlify Function automatically when using the Nitro Netlify preset.

**Pre-launch checklist:**

- [ ] Add `public/og-image.png` at 1200×630px
- [ ] Replace `onesmuswane.netlify.app` with real domain in `index.vue`, `sitemap.xml`, `robots.txt`
- [ ] Add `GITHUB_TOKEN` env var in Netlify dashboard (optional but recommended)
- [ ] Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools
- [ ] Verify JSON-LD at [Google Rich Results Test](https://search.google.com/test/rich-results)

---

## Contact

- Email: [wane.onesmus@my1health.com](mailto:wane.onesmus@my1health.com)
- GitHub: [github.com/OnesmusWane](https://github.com/OnesmusWane)
- LinkedIn: [linkedin.com/in/onesmus-wane-9a19a61a0](https://www.linkedin.com/in/onesmus-wane-9a19a61a0)
