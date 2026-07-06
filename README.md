# CloudNexus Technologies

Premium IT startup website built with Next.js 15, React, TypeScript, and TailwindCSS.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t cloudnexus .
docker run -p 3000:3000 cloudnexus
```

## Project Structure

```
src/
├── app/              # Next.js App Router (pages, layout, API routes)
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Page sections (Hero, About, Services, etc.)
│   ├── ui/           # Reusable UI (particles, counters, scroll reveal)
│   └── providers/    # Theme provider
└── lib/
    ├── data/         # All site content (single source of truth)
    └── utils.ts      # Utility functions
```

## Content Updates

All website content lives in `src/lib/data/site-data.ts`. Edit this file to update contact info, services, portfolio, pricing, and more.

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion, GSAP-ready
- **API:** Next.js Route Handlers (`/api/contact`, `/api/newsletter`)
- **Deploy:** Docker, Nginx, GitHub Actions CI/CD

## Contact

- **Email:** JKJAIKRISH8@gmail.com
- **Phone:** +91 98436 4937X
- **Address:** OMR, Thoraipakkam, Chennai, Tamil Nadu, India
