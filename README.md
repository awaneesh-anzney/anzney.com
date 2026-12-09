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
| `public/images/logo.svg` | `232x44` (SVG) | Primary Anzney Technovation logo for light header background |
| `public/images/logo-dark.svg` | `232x44` (SVG) | Light wordmark variant for dark navy footer |
| `public/images/hero.webp` | `1200x900` | Editorial photo of engineers collaborating on AI & web architecture |
| `public/images/about/story.webp` | `1000x750` | Team collaboration photo in studio/office for About page |
| `public/images/team/member-1.webp` | `600x720` | Leadership portrait — CEO |
| `public/images/team/member-2.webp` | `600x720` | Leadership portrait — VP of Engineering & AI |
| `public/images/team/member-3.webp` | `600x720` | Leadership portrait — Head of Cloud & DevOps |
| `public/images/team/member-4.webp` | `600x720` | Leadership portrait — Director of Digital Growth |
| `public/images/services/web-dev.webp` | `960x640` | Web engineering workspace / Next.js application visual |
| `public/images/services/dedicated-devs.webp` | `960x640` | Dedicated engineering pod pairing session |
| `public/images/services/devops.webp` | `960x640` | Cloud infrastructure & CI/CD observability dashboard |
| `public/images/services/digital-marketing.webp` | `960x640` | Growth & technical SEO analytics visual |
| `public/images/services/ai-solutions.webp` | `960x640` | AI workflow automation / RAG architecture visual |
| `public/images/services/cloud-architecture.webp` | `960x640` | Cloud modernization & system architecture planning |
| `public/images/products/product-1.webp` | `960x640` | Anzney FlowAI UI showcase |
| `public/images/products/product-2.webp` | `960x640` | Anzney PulseOps FinOps/Kubernetes dashboard UI |
| `public/images/products/product-3.webp` | `960x640` | Anzney LaunchKit GCC bilingual EN/AR RTL storefront UI |
| `public/images/products/product-4.webp` | `960x640` | Anzney SquadBoard sprint governance portal UI |
| `public/images/contact/map-preview.webp` | `1200x600` | Regional hub map graphic (or replace with Google Maps embed) |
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
