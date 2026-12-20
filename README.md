# Ravisha Rathod Portfolio

Production foundation and Phase 3 non-personal 3D hero infrastructure for Ravisha Rathod’s developer and AI/ML engineer portfolio. The site uses Next.js App Router, TypeScript, React, Tailwind CSS v4, Lucide React, React Three Fiber, Three.js and GSAP.

## Setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

The app runs at `http://localhost:3000` by default. Set `NEXT_PUBLIC_SITE_URL` to the eventual production URL before deployment. Until then, the repository uses the explicit placeholder `https://portfolio-domain.example` for canonical, sitemap and robots URLs.

## Verification commands

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Content and source of truth

Approved profile data is centralized in `src/data/`. It was transcribed and polished from Ravisha’s approved LinkedIn review. Unverified demo URLs are intentionally omitted; GitHub links are included only for repositories verified during Phase 1. The LinkedIn profile remains the source of truth for future updates.

## Known limitations and placeholders

- The personal About statement, portfolio domain and some project demos remain placeholders or pending confirmation.
- LinkedIn lists an unusual `2009–2022` date range for the senior-secondary entry; that source note is retained in data and should be confirmed before changing it.
- No contact form is included. Email and LinkedIn are the active contact routes, so there is currently no form data, rate limiting or server-side submission endpoint to secure.
- Analytics and error tracking are not installed or represented as active.
- The current hero uses a procedural fictional avatar and studio environment. No final Ravisha likeness or approved GLB asset has been added.
- LinkedIn profile-photo access was blocked by the public authentication wall during Phase 3 review, but Ravisha has now supplied an approved reference photograph directly in chat. The photo remains private and is not copied into `public/`; a personalized GLB still needs to be authored and validated.

## Architecture

- `src/app/` contains routes, metadata, sitemap, robots and global styles.
- `src/components/` contains reusable layout, section and UI components.
- `src/data/` is the single content source for profile, skills, projects, experience, education and certifications.
- `src/lib/` contains site configuration and small utilities.
- `public/og-placeholder.svg` is the current social preview placeholder.

## 3D implementation and art direction

The fictional avatar direction, minimal studio environment, animation states, GLB structure and loading constraints are documented in:

- `docs/character-spec.md`
- `docs/environment-spec.md`
- `docs/3d-asset-pipeline.md`

The current hero loads a client-only React Three Fiber scene dynamically. The scene is split into environment, lighting, camera, character, loader, animation, WebGL detection, error-boundary and fallback components. It includes pointer-following motion, existing restrained GSAP ScrollTrigger depth/rotation, teal/violet studio lighting, a procedural non-personal avatar, ContactShadows on desktop, reduced scene quality on mobile, and a reduced-motion/WebGL fallback. Final GLB assets remain deferred until the reference photograph and asset approval are available. See `docs/phase-3-reference-status.md` for the access boundary and next input.

## Future candidates

Only after further approval: replace the procedural avatar with an approved GLB, add authored animation clips, refine camera choreography, verify remaining project demos, and implement any real contact submission workflow with server-side validation, spam protection and rate limiting.
