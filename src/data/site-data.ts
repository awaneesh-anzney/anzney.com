export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceOverviewItem {
  id: string;
  title: string;
  slug: string;
  href: string;
  shortDescription: string;
  highlights: string[];
  iconName:
    | "Code2"
    | "Users"
    | "CloudCog"
    | "TrendingUp"
    | "Sparkles"
    | "ShieldCheck";
  image: string;
  imageAlt: string;
  imageNote: string;
}

export interface ServiceDetailData {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageNote: string;
  benefits: Array<{
    title: string;
    description: string;
    iconName:
      | "Zap"
      | "ShieldCheck"
      | "Layers"
      | "Globe"
      | "Gauge"
      | "Cpu"
      | "Users"
      | "TrendingUp";
  }>;
  techStack: Array<{ name: string; category: string }>;
  process: Array<{ step: string; title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "ai" | "cloud" | "growth";
  categoryLabel: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  imageNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export const SITE_INFO = {
  name: "Anzney Technovation",
  tagline: "Innovating the Future with AI",
  url: "https://www.anzney.com",
  email: "[EMAIL]",
  phone: "[PHONE]",
  whatsappNumber: "[WHATSAPP_NUMBER]",
  whatsappUrl: "https://wa.me/[WHATSAPP_NUMBER]",
  servingLine: "Serving India • UAE • Saudi Arabia",
  social: {
    linkedin: "https://www.linkedin.com/company/[LINKEDIN_HANDLE]",
    x: "https://x.com/[X_HANDLE]",
    github: "https://github.com/[GITHUB_HANDLE]",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/product" },
  { label: "Services", href: "/services" },
];

export const CLIENT_LOGOS = [
  {
    name: "[CLIENT_01]",
    region: "FinTech • India",
    src: "/images/clients/client-1.svg",
    alt: "Placeholder enterprise FinTech client logo (India)",
  },
  {
    name: "[CLIENT_02]",
    region: "Procurement • UAE",
    src: "/images/clients/client-2.svg",
    alt: "Placeholder enterprise procurement client logo (UAE)",
  },
  {
    name: "[CLIENT_03]",
    region: "Logistics • KSA",
    src: "/images/clients/client-3.svg",
    alt: "Placeholder enterprise logistics client logo (Saudi Arabia)",
  },
  {
    name: "[CLIENT_04]",
    region: "HealthTech • India",
    src: "/images/clients/client-4.svg",
    alt: "Placeholder enterprise HealthTech client logo (India)",
  },
  {
    name: "[CLIENT_05]",
    region: "Retail • UAE",
    src: "/images/clients/client-5.svg",
    alt: "Placeholder enterprise retail client logo (UAE)",
  },
  {
    name: "[CLIENT_06]",
    region: "Cloud Ops • KSA",
    src: "/images/clients/client-6.svg",
    alt: "Placeholder enterprise cloud client logo (Saudi Arabia)",
  },
];

export const SERVICES_OVERVIEW: ServiceOverviewItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    slug: "web-development",
    href: "/services/web-development",
    shortDescription:
      "Sub-second SaaS applications, B2B customer portals, and bilingual storefronts engineered with Next.js, TypeScript, and clean APIs.",
    highlights: [
      "95+ Lighthouse Core Web Vitals targets",
      "English & Arabic (RTL) localization",
      "WCAG AA accessibility & technical SEO",
    ],
    iconName: "Code2",
    image: "/images/services/web-dev.png",
    imageAlt: "Web development architecture with responsive UI blocks and cloud API connections",
    imageNote: "Tech PNG illustration of responsive web UI, code editor, and API cloud nodes (960x640)",
  },
  {
    id: "dedicated-developers",
    title: "Dedicated Developers",
    slug: "dedicated-developers",
    href: "/services/dedicated-developers",
    shortDescription:
      "Senior full-stack, React, Python/AI, mobile, and cloud engineers who join your Slack, Git repos, and daily sprints within days.",
    highlights: [
      "Vetted shortlist ready in 5–7 days",
      "Full IST, GST (UAE) & AST (KSA) overlap",
      "Zero recruiting fees & 100% IP control",
    ],
    iconName: "Users",
    image: "/images/services/dedicated-devs.png",
    imageAlt: "Dedicated software engineering team connected across global time zones",
    imageNote: "Tech PNG illustration of distributed engineering pods and Git PR workflows (960x640)",
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineering",
    slug: "devops",
    href: "/services/devops",
    shortDescription:
      "Zero-downtime CI/CD automation, Kubernetes clusters, and Terraform Infrastructure as Code across Middle East and global cloud regions.",
    highlights: [
      "25–40% average cloud spend reduction",
      "AWS, Azure & GCP regional residency",
      "24/7 SLO alerting & automated rollbacks",
    ],
    iconName: "CloudCog",
    image: "/images/services/devops.png",
    imageAlt: "Cloud infrastructure CI/CD pipeline and observability telemetry view",
    imageNote: "Tech PNG illustration of CI/CD pipelines, containers, and cloud observability (960x640)",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    shortDescription:
      "Full-funnel technical SEO, high-intent paid search, and conversion engineering designed to grow qualified B2B and enterprise pipeline.",
    highlights: [
      "Bilingual EN / AR regional search SEO",
      "Google & LinkedIn demand generation",
      "Server-side GA4 & CRM revenue tracking",
    ],
    iconName: "TrendingUp",
    image: "/images/services/digital-marketing.png",
    imageAlt: "Digital marketing analytics, conversion funnel, and global SEO reach",
    imageNote: "Tech PNG illustration of rising SEO growth charts and conversion funnels (960x640)",
  },
  {
    id: "ai-automation",
    title: "AI & Intelligent Automation",
    slug: "ai-automation",
    href: "/services#ai-automation",
    shortDescription:
      "Private enterprise RAG search, support triage copilots, and audited LLM workflows that turn internal data into instant action.",
    highlights: [
      "Source-cited RAG over docs & ERPs",
      "Strict RBAC & PII redaction guardrails",
      "Slack, Teams & web portal connectors",
    ],
    iconName: "Sparkles",
    image: "/images/services/ai-solutions.png",
    imageAlt: "AI workflow automation interface connecting enterprise knowledge systems",
    imageNote: "Tech PNG illustration of AI workflow orchestration and RAG pipelines (960x640)",
  },
  {
    id: "cloud-security",
    title: "Architecture & Modernization",
    slug: "cloud-security",
    href: "/services#architecture-modernization",
    shortDescription:
      "Incremental re-platforming of slow legacy monoliths into modular, API-first architectures with zero disruption to live revenue.",
    highlights: [
      "Strangler-fig zero-downtime migrations",
      "API gateways & microservices governance",
      "Playwright automated regression suites",
    ],
    iconName: "ShieldCheck",
    image: "/images/services/cloud-architecture.png",
    imageAlt: "Enterprise cloud modernization with API gateway and microservices",
    imageNote: "Tech PNG illustration of API gateway security and modular microservices (960x640)",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Production AI Without the Hype",
    description:
      "We deploy practical RAG copilots and workflow automation with real evaluation metrics, PII guardrails, and clear ROI.",
    iconName: "Sparkles" as const,
  },
  {
    title: "Aligned to IST, GST & AST Hours",
    description:
      "With active clients across India, the UAE, and Saudi Arabia, our squads join your standups and sprint reviews in real time.",
    iconName: "Globe" as const,
  },
  {
    title: "Principal-Led Engineering Pods",
    description:
      "Every codebase is guided by senior architects and full-stack leads—never handed off to unvetted juniors after kickoff.",
    iconName: "Award" as const,
  },
  {
    title: "100% IP & Predictable Velocity",
    description:
      "Automated CI/CD quality gates, weekly working demos, and full repository ownership from day one.",
    iconName: "ShieldCheck" as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Audit business KPIs, existing architecture, compliance boundaries, and user journeys to lock a clear roadmap.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Craft responsive design systems, interactive prototypes, and resilient cloud blueprints before writing production code.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "Ship clean TypeScript and cloud modules in transparent two-week sprints with automated unit and E2E tests.",
  },
  {
    step: "04",
    title: "Deploy",
    description:
      "Execute zero-downtime CI/CD releases with container security scans, edge caching, and Core Web Vitals checks.",
  },
  {
    step: "05",
    title: "Support",
    description:
      "Provide 24/7 observability, SLA-backed incident response, FinOps tuning, and continuous feature evolution.",
  },
];

export const STATS_ITEMS = [
  {
    value: 120,
    suffix: "+",
    label: "Digital Products Shipped",
    detail: "Across SaaS, commerce, and enterprise portals",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention Rate",
    detail: "Long-term partnerships across India & GCC",
  },
  {
    value: 45,
    suffix: "+",
    label: "Dedicated Engineers",
    detail: "Full-stack, DevOps, AI & QA specialists",
  },
  {
    value: 3,
    suffix: " Regions",
    label: "Active Delivery Hubs",
    detail: "India, United Arab Emirates & Saudi Arabia",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Anzney Technovation rebuilt our multi-region procurement portal in Next.js and cut page load times by more than half. Their sprint discipline felt like an in-house engineering team.",
    author: "[CLIENT_NAME_1]",
    role: "VP of Engineering",
    company: "[ENTERPRISE_CLIENT_UAE]",
    location: "Dubai, UAE",
  },
  {
    quote:
      "Scaling our Riyadh logistics platform required engineers who understood Kubernetes, bilingual RTL interfaces, and strict SLAs. Anzney delivered every milestone ahead of schedule.",
    author: "[CLIENT_NAME_2]",
    role: "Chief Technology Officer",
    company: "[LOGISTICS_GROUP_KSA]",
    location: "Riyadh, Saudi Arabia",
  },
  {
    quote:
      "From dedicated React developers to our AWS CI/CD overhaul and organic SEO roadmap, Anzney helped us double qualified B2B demo requests within two quarters.",
    author: "[CLIENT_NAME_3]",
    role: "Founder & Managing Director",
    company: "[FINTECH_VENTURES_IN]",
    location: "Bengaluru, India",
  },
  {
    quote:
      "What sets Anzney apart is architectural clarity. They do not just ship tickets—they challenge assumptions, reduce cloud spend, and build software that stays easy to extend.",
    author: "[CLIENT_NAME_4]",
    role: "Head of Digital Transformation",
    company: "[RETAIL_HOLDINGS_UAE]",
    location: "Abu Dhabi, UAE",
  },
];

export const HOME_FAQS = [
  {
    question: "Which regions does Anzney Technovation actively serve?",
    answer:
      "We serve growth-stage startups and enterprise teams worldwide, with active delivery coverage and dedicated account alignment across India, the UAE (Dubai, Abu Dhabi), and Saudi Arabia (Riyadh, Jeddah, Dammam).",
  },
  {
    question: "How quickly can we onboard dedicated developers?",
    answer:
      "For core stacks such as Next.js, TypeScript, React, Python/AI, and AWS DevOps, we present a vetted shortlist within 5 to 7 business days and complete sprint onboarding within two weeks.",
  },
  {
    question: "Do you build bilingual English and Arabic (RTL) web applications?",
    answer:
      "Yes. For organizations operating in Saudi Arabia and the UAE, we engineer bidirectional EN/AR RTL interfaces with localized URLs, schema SEO, VAT-ready workflows, and regional payment integrations.",
  },
  {
    question: "How do you deploy AI into enterprise systems safely?",
    answer:
      "We focus on auditable AI—private RAG document search, support triage agents, and workflow copilots—enforced with role-based permissions, PII redaction, and source citations.",
  },
  {
    question: "Who owns the source code and cloud intellectual property?",
    answer:
      "You retain 100% ownership of all source code, Terraform/cloud infrastructure definitions, design assets, and documentation from day one.",
  },
];

export const OFFICES = [
  {
    country: "India",
    badge: "Engineering HQ",
    city: "Bengaluru / [CITY_IN]",
    address: "[ADDRESS_INDIA]",
    phone: "[PHONE_INDIA]",
    email: "[EMAIL]",
    hours: "Mon – Fri, 9:30 AM – 6:30 PM IST",
  },
  {
    country: "United Arab Emirates",
    badge: "GCC Client Hub",
    city: "Dubai / [CITY_UAE]",
    address: "[ADDRESS_UAE]",
    phone: "[PHONE_UAE]",
    email: "[EMAIL]",
    hours: "Sun – Thu / Mon – Fri, 9:00 AM – 6:00 PM GST",
  },
  {
    country: "Saudi Arabia",
    badge: "Enterprise Delivery",
    city: "Riyadh / [CITY_KSA]",
    address: "[ADDRESS_KSA]",
    phone: "[PHONE_KSA]",
    email: "[EMAIL]",
    hours: "Sun – Thu, 9:00 AM – 6:00 PM AST",
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: "[FOUNDER_NAME_1]",
    role: "Chief Executive Officer",
    bio: "Leads global strategy, enterprise client partnerships across India and the GCC, and AI-first delivery governance.",
    image: "/images/team/member-1.svg",
    imageAlt: "Portrait of Anzney Technovation Chief Executive Officer",
    imageNote: "Executive studio portrait in smart business attire on neutral warm backdrop (600x720)",
  },
  {
    name: "[LEADER_NAME_2]",
    role: "VP of Engineering & AI",
    bio: "Oversees full-stack architecture, TypeScript/Next.js standards, and production LLM workflow deployments.",
    image: "/images/team/member-2.svg",
    imageAlt: "Portrait of VP of Engineering and AI at Anzney Technovation",
    imageNote: "Studio portrait of engineering leader in modern tech office (600x720)",
  },
  {
    name: "[LEADER_NAME_3]",
    role: "Head of Cloud & DevOps",
    bio: "Architects multi-region AWS and Azure infrastructure, Kubernetes automation, and 24/7 SRE reliability programs.",
    image: "/images/team/member-3.svg",
    imageAlt: "Portrait of Head of Cloud and DevOps at Anzney Technovation",
    imageNote: "Professional portrait of cloud architecture lead (600x720)",
  },
  {
    name: "[LEADER_NAME_4]",
    role: "Director of Digital Growth",
    bio: "Drives technical SEO, multilingual GCC market expansion, and conversion-focused performance campaigns.",
    image: "/images/team/member-4.svg",
    imageAlt: "Portrait of Director of Digital Growth at Anzney Technovation",
    imageNote: "Professional portrait of digital growth director (600x720)",
  },
];

export const CORE_VALUES = [
  {
    title: "Craft Over Shortcuts",
    description:
      "Maintainable codebases, clear documentation, and accessible interfaces always outlast rushed hacks.",
  },
  {
    title: "Radical Transparency",
    description:
      "Honest timelines, direct engineer communication, and weekly working software demos.",
  },
  {
    title: "Outcome-Driven AI",
    description:
      "We deploy AI where it solves real operational friction or unlocks measurable revenue—never as a gimmick.",
  },
  {
    title: "Borderless Collaboration",
    description:
      "Seamless cultural and time-zone alignment across India, the UAE, Saudi Arabia, and global teams.",
  },
];

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: "anzney-flow-ai",
    name: "Anzney FlowAI",
    category: "ai",
    categoryLabel: "AI & Automation",
    tagline: "Enterprise Knowledge Copilot & Workflow Orchestrator",
    description:
      "Connect internal SOPs, ERP records, and support tickets into an audited AI assistant with role-based permissions and source citations.",
    features: [
      "Private RAG indexing over PDFs, Notion, Confluence & SQL",
      "Role-based access control & PII redaction guardrails",
      "Slack, Microsoft Teams, and web widget connectors",
      "Real-time accuracy scoring & human-review queues",
    ],
    image: "/images/products/product-1.svg",
    imageAlt: "Anzney FlowAI enterprise knowledge copilot interface",
    imageNote: "Clean SaaS UI showcase of AI knowledge search & citation panel (960x640)",
    ctaLabel: "Request FlowAI Demo",
    ctaHref: "/contact?service=AI+%26+Automation",
  },
  {
    id: "anzney-pulse-ops",
    name: "Anzney PulseOps",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    tagline: "Unified Kubernetes & Cloud Cost Intelligence",
    description:
      "Consolidate deployment health, cluster utilization, and cloud FinOps alerts into one actionable engineering control plane.",
    features: [
      "Multi-cloud AWS, Azure & GCP spend anomaly alerts",
      "Automated DORA metrics & CI/CD release tracking",
      "Zero-agent Kubernetes health & SLO burn-rate monitors",
      "Slack & PagerDuty instant incident runbook triggers",
    ],
    image: "/images/products/product-2.svg",
    imageAlt: "Anzney PulseOps cloud monitoring and FinOps dashboard",
    imageNote: "Modern DevOps observability and cluster metrics dashboard mockup (960x640)",
    ctaLabel: "Explore PulseOps",
    ctaHref: "/contact?service=DevOps+%26+Cloud+Engineering",
  },
  {
    id: "anzney-commerce-rtl",
    name: "Anzney LaunchKit GCC",
    category: "growth",
    categoryLabel: "Commerce & Growth",
    tagline: "Bilingual Next.js Storefront & B2B Portal Accelerator",
    description:
      "Launch fast, SEO-ready English and Arabic RTL web portals with pre-integrated regional payments, VAT invoicing, and analytics.",
    features: [
      "Native EN / AR RTL layout switching & localized URLs",
      "95+ Lighthouse Core Web Vitals baseline out of the box",
      "Headless CMS, ERP sync & regional payment adapters",
      "Automated schema markup & server-side conversion tracking",
    ],
    image: "/images/products/product-3.svg",
    imageAlt: "Anzney LaunchKit GCC bilingual web commerce accelerator",
    imageNote: "Responsive bilingual English and Arabic RTL commerce interface preview (960x640)",
    ctaLabel: "Book Architecture Call",
    ctaHref: "/contact?service=Web+Development",
  },
  {
    id: "anzney-talent-hub",
    name: "Anzney SquadBoard",
    category: "cloud",
    categoryLabel: "Cloud & DevOps",
    tagline: "Dedicated Engineering Pod Governance Portal",
    description:
      "Give CTOs and product owners transparent sprint velocity, code quality telemetry, and resource allocation for embedded teams.",
    features: [
      "Live sprint burndown & PR review SLA visibility",
      "Integrated onboarding playbooks & access checklists",
      "Automated weekly executive delivery digests",
      "Direct time-zone overlap scheduling across IST, GST & AST",
    ],
    image: "/images/products/product-4.svg",
    imageAlt: "Anzney SquadBoard engineering pod management view",
    imageNote: "Clean engineering sprint velocity and team portal UI mockup (960x640)",
    ctaLabel: "Build Your Pod",
    ctaHref: "/contact?service=Dedicated+Developers",
  },
];

export const SERVICE_DETAILS: Record<
  "web-development" | "dedicated-developers" | "devops" | "digital-marketing",
  ServiceDetailData
> = {
  "web-development": {
    slug: "web-development",
    path: "/services/web-development",
    title: "Web Development Services",
    metaTitle: "Web Development Services | Anzney Technovation",
    metaDescription:
      "Custom Next.js, React, and TypeScript web development for startups and enterprises in India, UAE, Saudi Arabia, and worldwide.",
    keywords: [
      "Web Development Company",
      "Next.js Development India UAE Saudi Arabia",
      "Enterprise Web Application Development",
      "TypeScript React Agency",
    ],
    badge: "Web Engineering",
    heroTitle: "High-Performance Web Applications Built to Scale",
    heroSubtitle:
      "From SaaS platforms and B2B portals to bilingual English/Arabic storefronts, we engineer fast, secure, SEO-ready web experiences.",
    heroImage: "/images/services/web-dev.png",
    heroImageAlt: "Anzney Technovation web engineering dashboard and code architecture",
    heroImageNote: "Modern SaaS web app interface displayed on desktop workstation (960x640)",
    benefits: [
      {
        title: "Sub-Second Core Web Vitals",
        description:
          "Server Components, smart image optimization, and edge caching keep LCP and INP green on mobile and desktop.",
        iconName: "Gauge",
      },
      {
        title: "Clean TypeScript Foundations",
        description:
          "Strict typing, modular design systems, and automated tests make future feature releases predictable and safe.",
        iconName: "Layers",
      },
      {
        title: "SEO & Multilingual Ready",
        description:
          "Semantic markup, JSON-LD structured data, and first-class English & Arabic RTL support for GCC and global reach.",
        iconName: "Globe",
      },
      {
        title: "Enterprise Security Posture",
        description:
          "OWASP-aligned authentication, RBAC permissions, and audited API integrations built into every release.",
        iconName: "ShieldCheck",
      },
    ],
    techStack: [
      { name: "Next.js (App Router)", category: "Frontend & SSR" },
      { name: "React 19 & TypeScript", category: "UI Engineering" },
      { name: "Tailwind CSS & shadcn/ui", category: "Design Systems" },
      { name: "Node.js & NestJS", category: "Backend APIs" },
      { name: "Python & FastAPI", category: "AI & Data APIs" },
      { name: "PostgreSQL & Redis", category: "Data Layer" },
      { name: "GraphQL & REST", category: "Integrations" },
      { name: "Playwright & Vitest", category: "Automated QA" },
    ],
    process: [
      {
        step: "01",
        title: "Architecture & UX Mapping",
        description:
          "Define information architecture, user flows, API contracts, and performance budgets.",
      },
      {
        step: "02",
        title: "Component System & Build",
        description:
          "Develop reusable accessible UI components alongside typed backend services in two-week sprints.",
      },
      {
        step: "03",
        title: "QA, SEO & Accessibility Audit",
        description:
          "Verify cross-browser responsiveness, WCAG AA contrast, schema markup, and Core Web Vitals.",
      },
      {
        step: "04",
        title: "Launch & Continuous Growth",
        description:
          "Deploy with automated rollback protection, real-user telemetry, and ongoing feature iteration.",
      },
    ],
    faqs: [
      {
        question: "Why do you recommend Next.js and TypeScript for enterprise web apps?",
        answer:
          "Next.js with TypeScript combines server-side rendering for SEO and fast first load with end-to-end type safety, reducing production bugs and speeding up long-term maintenance.",
      },
      {
        question: "Can you modernize our existing React, WordPress, or legacy portal?",
        answer:
          "Yes. We routinely migrate legacy frontends and monolithic portals to modern Next.js architectures incrementally without disrupting active customers.",
      },
      {
        question: "Do you build Arabic RTL interfaces for Saudi Arabia and UAE clients?",
        answer:
          "Yes. We design and engineer full bidirectional (LTR/RTL) layouts, localized routing, and region-specific payment and compliance integrations.",
      },
    ],
  },
  "dedicated-developers": {
    slug: "dedicated-developers",
    path: "/services/dedicated-developers",
    title: "Dedicated Developers",
    metaTitle: "Hire Dedicated Developers | Anzney Technovation",
    metaDescription:
      "Embed pre-vetted full-stack, AI, React, Node.js, and DevOps engineers into your team across India, UAE, Saudi Arabia, and globally.",
    keywords: [
      "Hire Dedicated Developers",
      "Staff Augmentation India UAE Saudi Arabia",
      "Remote Full-Stack Engineering Team",
      "Dedicated Next.js Developers",
    ],
    badge: "Staff Augmentation",
    heroTitle: "Pre-Vetted Engineering Talent Embedded in Your Team",
    heroSubtitle:
      "Scale your product roadmap fast with senior full-stack, AI, mobile, and cloud engineers aligned to your workflows and time zone.",
    heroImage: "/images/services/dedicated-devs.png",
    heroImageAlt: "Dedicated Anzney software engineers collaborating remotely",
    heroImageNote: "Software engineers pairing in a clean collaborative workspace (960x640)",
    benefits: [
      {
        title: "Top 3% Technical Vetting",
        description:
          "Every engineer passes live architecture, code quality, and communication evaluations before joining your shortlist.",
        iconName: "Users",
      },
      {
        title: "Time-Zone Overlap (IST / GST / AST)",
        description:
          "Real-time collaboration during UAE, Saudi Arabia, India, and European working hours with daily standups.",
        iconName: "Globe",
      },
      {
        title: "Zero Recruiting Overhead",
        description:
          "Skip months of sourcing and HR administration—onboard individual specialists or full cross-functional pods in days.",
        iconName: "Zap",
      },
      {
        title: "Full IP & Governance Control",
        description:
          "Engineers work inside your Git repositories, Jira/Linear boards, and security policies with 100% IP ownership.",
        iconName: "ShieldCheck",
      },
    ],
    techStack: [
      { name: "React, Next.js & Vue", category: "Frontend Engineers" },
      { name: "Node.js, Python & Go", category: "Backend Engineers" },
      { name: "React Native & Flutter", category: "Mobile Developers" },
      { name: "LangChain & OpenAI / Gemini", category: "AI Engineers" },
      { name: "AWS, Azure & Kubernetes", category: "Cloud & SRE" },
      { name: "PostgreSQL & MongoDB", category: "Data Engineers" },
      { name: "Cypress & Playwright", category: "QA Automation" },
      { name: "Figma & Design Systems", category: "Product Designers" },
    ],
    process: [
      {
        step: "01",
        title: "Role & Stack Calibration",
        description:
          "Align on seniority, domain context, required stack, and target time-zone overlap.",
      },
      {
        step: "02",
        title: "Curated Shortlist in 5–7 Days",
        description:
          "Review technical profiles and interview pre-vetted engineers directly with your tech leads.",
      },
      {
        step: "03",
        title: "Guided Sprint Onboarding",
        description:
          "Seamless integration into your Slack, repositories, CI/CD, and security guardrails.",
      },
      {
        step: "04",
        title: "Ongoing Delivery Support",
        description:
          "Monthly engineering health check-ins and flexible scaling up or down as priorities shift.",
      },
    ],
    faqs: [
      {
        question: "Can we interview the developers before they join our project?",
        answer:
          "Always. You interview and approve every engineer before onboarding so you are confident in both technical depth and team culture fit.",
      },
      {
        question: "What engagement models do you offer?",
        answer:
          "We offer individual dedicated full-time engineers, managed cross-functional pods (engineers + QA + PM), and flexible multi-quarter retainers.",
      },
      {
        question: "What happens if a developer is not the right fit?",
        answer:
          "We provide a zero-friction replacement guarantee and handle knowledge transfer so your sprint velocity stays protected.",
      },
    ],
  },
  devops: {
    slug: "devops",
    path: "/services/devops",
    title: "DevOps & Cloud Engineering",
    metaTitle: "DevOps & Cloud Services | Anzney Technovation",
    metaDescription:
      "CI/CD automation, Kubernetes, Terraform, and 24/7 cloud reliability engineering for businesses in India, UAE, Saudi Arabia, and worldwide.",
    keywords: [
      "DevOps Services",
      "Kubernetes Cloud Consulting India UAE KSA",
      "CI/CD Pipeline Automation",
      "AWS Azure Terraform Engineers",
    ],
    badge: "Cloud & SRE",
    heroTitle: "Automated Infrastructure Built for Uptime and Speed",
    heroSubtitle:
      "Ship daily without deployment anxiety. We design resilient CI/CD pipelines, Infrastructure as Code, and cost-efficient cloud platforms.",
    heroImage: "/images/services/devops.png",
    heroImageAlt: "Cloud DevOps pipeline and observability infrastructure metrics",
    heroImageNote: "Cloud observability dashboard and automated pipeline visualization (960x640)",
    benefits: [
      {
        title: "Zero-Downtime Deployments",
        description:
          "Blue-green and canary release pipelines with automated health checks and instant rollback safety.",
        iconName: "Zap",
      },
      {
        title: "Infrastructure as Code",
        description:
          "Reproducible Terraform and Helm modules eliminate manual console drift across staging and production.",
        iconName: "Cpu",
      },
      {
        title: "25–40% Cloud Cost Savings",
        description:
          "Right-sized compute, autoscaling policies, and FinOps visibility stop runaway cloud bills.",
        iconName: "Gauge",
      },
      {
        title: "Security & Compliance Ready",
        description:
          "Container scanning, secrets management, least-privilege IAM, and audit logging aligned to enterprise standards.",
        iconName: "ShieldCheck",
      },
    ],
    techStack: [
      { name: "AWS, Azure & GCP", category: "Cloud Providers" },
      { name: "Kubernetes (EKS / AKS / GKE)", category: "Orchestration" },
      { name: "Terraform & Pulumi", category: "Infrastructure as Code" },
      { name: "GitHub Actions & GitLab CI", category: "CI/CD Pipelines" },
      { name: "Docker & Helm", category: "Containers" },
      { name: "Prometheus, Grafana & Datadog", category: "Observability" },
      { name: "Cloudflare & WAF", category: "Edge & Security" },
      { name: "Vault & KMS", category: "Secrets & IAM" },
    ],
    process: [
      {
        step: "01",
        title: "Cloud & Reliability Audit",
        description:
          "Assess deployment bottlenecks, single points of failure, security gaps, and monthly cloud spend.",
      },
      {
        step: "02",
        title: "IaC & Pipeline Blueprint",
        description:
          "Codify environments in Terraform and standardize CI/CD build, test, and security scan stages.",
      },
      {
        step: "03",
        title: "Migration & Observability",
        description:
          "Roll out containerized workloads with unified logs, traces, SLO alerts, and automated backups.",
      },
      {
        step: "04",
        title: "24/7 SRE & FinOps Tuning",
        description:
          "Continuous uptime stewardship, incident runbooks, and quarterly cost-efficiency reviews.",
      },
    ],
    faqs: [
      {
        question: "Do you support regional data residency requirements in Saudi Arabia and the UAE?",
        answer:
          "Yes. We architect deployments across Middle East cloud regions (such as AWS me-central-1 / me-south-1, Azure UAE, and GCP Dammam) to align with local compliance policies.",
      },
      {
        question: "Can you optimize our existing AWS or Azure bill without re-architecting everything?",
        answer:
          "Yes. Our initial FinOps assessment typically identifies quick wins in idle instances, storage tiers, NAT gateways, and autoscaling within the first two weeks.",
      },
      {
        question: "Do you provide 24/7 production monitoring and incident response?",
        answer:
          "Yes. We offer SLA-backed managed DevOps and SRE retainers with automated alerting and escalation.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    path: "/services/digital-marketing",
    title: "Digital Marketing Services",
    metaTitle: "Digital Marketing & SEO | Anzney Technovation",
    metaDescription:
      "Technical SEO, performance marketing, and conversion optimization for B2B and enterprise brands across India, UAE, Saudi Arabia, and worldwide.",
    keywords: [
      "Digital Marketing Agency",
      "Technical SEO India UAE Saudi Arabia",
      "B2B Performance Marketing",
      "Conversion Rate Optimization",
    ],
    badge: "Growth & SEO",
    heroTitle: "Measurable Organic & Paid Growth That Converts",
    heroSubtitle:
      "Combine technical SEO, high-intent paid acquisition, and conversion engineering to turn search and social traffic into qualified pipeline.",
    heroImage: "/images/services/digital-marketing.png",
    heroImageAlt: "Digital growth analytics and SEO performance metrics review",
    heroImageNote: "Editorial analytics screen displaying organic growth and conversion attribution (960x640)",
    benefits: [
      {
        title: "Technical & AI-Era SEO",
        description:
          "Clean site architecture, Core Web Vitals, schema markup, and high-authority content built to rank across search engines.",
        iconName: "TrendingUp",
      },
      {
        title: "GCC & Global Localization",
        description:
          "Targeted regional keyword strategies for India, UAE, and Saudi Arabia—including Arabic and English search intent.",
        iconName: "Globe",
      },
      {
        title: "ROI-Focused Paid Media",
        description:
          "Precision Google Ads and LinkedIn B2B demand generation optimized for pipeline quality, not vanity clicks.",
        iconName: "Zap",
      },
      {
        title: "Full-Funnel Attribution",
        description:
          "Server-side tracking, CRM integration, and landing page A/B testing so every marketing dollar is accountable.",
        iconName: "Gauge",
      },
    ],
    techStack: [
      { name: "GA4 & Tag Manager", category: "Analytics" },
      { name: "Google Search Console", category: "Search Health" },
      { name: "Semrush & Ahrefs", category: "SEO Intelligence" },
      { name: "Google Ads & LinkedIn Ads", category: "Paid Acquisition" },
      { name: "Schema & JSON-LD", category: "Structured Data" },
      { name: "HubSpot & CRM Sync", category: "Lead Attribution" },
      { name: "Looker Studio", category: "Executive Reporting" },
      { name: "Next.js Landing Pages", category: "CRO & Speed" },
    ],
    process: [
      {
        step: "01",
        title: "Market & Funnel Audit",
        description:
          "Benchmark technical SEO health, competitor share of voice, and current acquisition cost per lead.",
      },
      {
        step: "02",
        title: "Strategy & Tracking Setup",
        description:
          "Implement clean conversion events, CRM attribution, and a 90-day keyword and campaign roadmap.",
      },
      {
        step: "03",
        title: "Campaign & Content Execution",
        description:
          "Launch high-converting landing pages, authoritative SEO pillars, and tightly segmented ad groups.",
      },
      {
        step: "04",
        title: "Experiment & Scale",
        description:
          "Weekly bid optimization, creative testing, and monthly executive pipeline reporting.",
      },
    ],
    faqs: [
      {
        question: "How does your engineering background improve our SEO results?",
        answer:
          "Because our developers and SEO strategists sit together, technical fixes—like Core Web Vitals, canonicals, hreflang, and JSON-LD schema—get shipped cleanly instead of sitting in a backlog.",
      },
      {
        question: "Do you manage bilingual campaigns for UAE and Saudi Arabia?",
        answer:
          "Yes. We run localized English and Arabic search and social campaigns calibrated for regional buyer behavior across Dubai, Abu Dhabi, Riyadh, and Jeddah.",
      },
      {
        question: "How long does it take to see measurable impact?",
        answer:
          "Paid search and landing page CRO improvements typically show pipeline lift within 30 days, while compounding technical and content SEO gains build across 3 to 6 months.",
      },
    ],
  },
};
