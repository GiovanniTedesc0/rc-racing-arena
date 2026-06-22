# RC Racing Arena

Landing page + software architecture for **RC Racing Arena** — immersive RC racing entertainment in Bari, Italy.

## Stack

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 4 · shadcn-style UI · Framer Motion
- Dark premium theme, conversion-optimized

## Quick start

```bash
npm install
cp .env.example .env.local
# Set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Sections

1. Hero (animated + countdown)
2. How it works
3. Why it's different
4. Live rankings
5. Championships & tournaments
6. Events (birthday, corporate, etc.)
7. FAQ
8. Waiting list form
9. Footer

## Documentation

Full software ecosystem design: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

Web summary: `/docs/architecture`

## Deploy

Deploy to Vercel from this folder. Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in project env vars.
