# Anzney Technovation Website

Production-ready Next.js App Router + TypeScript + Tailwind CSS website for **Anzney Technovation**, serving enterprise and growth clients across India, the UAE, Saudi Arabia, and worldwide.

## Getting Started

```bash
npm install
npm run dev
```

Build and verify production output:

```bash
npm run build
npm run lint
```

## Required Images to Replace (`public/images/`)

Placeholder `.webp` and `.svg` files are generated under `public/images/` so every route loads cleanly with zero broken images. Replace these with your final brand photography and product visuals:

| Path | Recommended Size | Description |
| --- | --- | --- |
| `public/images/logo.png` | `823x480` (PNG) | Primary Anzney Technovation transparent orange logo |
| `public/images/hero-visual.png` | `1200x900` (PNG) | Isometric AI, cloud & web engineering hero illustration |
| `public/images/tech-showcase.png` | `1200x900` (PNG) | Architecture, code & telemetry visual showcase |
| `public/images/about/story.svg` | `1000x750` | Engineering studio & global delivery hub illustration |
| `public/images/team/member-1.svg` .. `member-4.svg` | `600x720` | Leadership portrait placeholders (replace with real photos) |
| `public/images/services/web-dev.png` | `960x640` (PNG) | Web engineering UI & API architecture illustration |
| `public/images/services/dedicated-devs.png` | `960x640` (PNG) | Dedicated engineering pod illustration |
| `public/images/services/devops.png` | `960x640` (PNG) | Cloud infrastructure & CI/CD observability illustration |
| `public/images/services/digital-marketing.png` | `960x640` (PNG) | Growth & technical SEO analytics illustration |
| `public/images/services/ai-solutions.png` | `960x640` (PNG) | AI workflow automation / RAG architecture illustration |
| `public/images/services/cloud-architecture.png` | `960x640` (PNG) | Cloud modernization & microservices illustration |
| `public/images/products/product-1.svg` .. `product-4.svg` | `960x640` | Product UI preview illustrations |
| `public/images/contact/map-preview.svg` | `1200x600` | Regional hub corridor graphic (or replace with Google Maps embed) |
| `public/images/clients/client-1.svg` .. `client-6.svg` | `160x40` (SVG) | Monochrome client logos |

## Placeholder Content to Replace

Search the codebase (primarily `src/data/site-data.ts`) and replace these markers before deploying:

- `[EMAIL]`, `[PHONE]`, `[PHONE_INDIA]`, `[PHONE_UAE]`, `[PHONE_KSA]`
- `[WHATSAPP_NUMBER]`
- `[ADDRESS]`, `[ADDRESS_INDIA]`, `[ADDRESS_UAE]`, `[ADDRESS_KSA]`, `[CITY_IN]`, `[CITY_UAE]`, `[CITY_KSA]`
- `[LINKEDIN_HANDLE]`, `[X_HANDLE]`, `[GITHUB_HANDLE]`
- `[CLIENT_01]` .. `[CLIENT_06]` and `[CLIENT_NAME_1]` .. `[CLIENT_NAME_4]`
- `[FOUNDER_NAME_1]`, `[LEADER_NAME_2]` .. `[LEADER_NAME_4]`
- Wire `src/components/ContactForm.tsx` submission handler to your backend API route or CRM webhook.
