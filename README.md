# saltymiles6am

> **MAKE MILES SALTY AGAIN** — *amphibia on the move. chasing elevation with every jump.*

Official landing page for **saltymiles6am**, a 6AM urban run club powered by rave energy. Built as a fast, monochrome, mobile-first static site.

---

## Tech Stack

- **Framework:** [Svelte 5](https://svelte.dev/) + [SvelteKit](https://kit.svelte.dev/) (static prerendering)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Language:** TypeScript
- **Runtime / Package Manager:** [Bun](https://bun.sh/)
- **Deployment:** [Vercel](https://vercel.com/) (`@sveltejs/adapter-vercel`)

---

## Project Structure

```text
saltymiles6am-web/
├─ src/
│  ├─ lib/
│  │  ├─ components/     # UI sections (Navbar, Hero, About, RunSchedule, Gallery, JoinCta, Footer, AudioPlayer)
│  │  └─ data/           # Static configuration (site.ts, runs.ts, gallery.ts, audio.ts)
│  ├─ routes/            # Pages (+page.svelte, /privacy, /terms, +error.svelte)
│  ├─ app.css            # Tailwind v4 @theme tokens & utilities
│  └─ app.html           # Root HTML shell
├─ static/               # Favicon, OG image, manifest, robots.txt, audio/
└─ docs/                 # Product Requirements Document (PRD)
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) v1.x+

### Installation & Development

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Type-check & Svelte diagnostics
bun run check

# Build for production
bun run build

# Preview production build locally
bun run preview
```

---

## Content Updates

All site content is managed via static TypeScript files in `src/lib/data/`:

- `src/lib/data/site.ts` — Brand metadata, social links (Strava, Instagram, WhatsApp), and navigation.
- `src/lib/data/runs.ts` — Weekly run schedule, meeting points, distance, pace, and elevation.
- `src/lib/data/gallery.ts` — Community photo gallery items and credits.
- `src/lib/data/audio.ts` — Background audio tracks served from `static/audio/`.

---

## Author

**@arvzhrcmxiv**

---

## License

© 2026 saltymiles6am. All rights reserved.
