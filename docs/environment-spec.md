# Minimal Abstract Environment Specification

Phase 2 visual direction for the future React Three Fiber scene. The environment is a dark editorial studio, not a large explorable world.

## Composition

- Background: charcoal studio with a soft radial falloff, never a flat pure-black void.
- Ground: a shallow matte plane or platform that gives the character contact and a controlled shadow.
- Architecture: two or three oversized abstract slabs, frames or monoliths placed outside the text-safe zone.
- Accent: one teal light path or thin structural line; violet is reserved for a secondary rim or distant plane.
- Atmosphere: subtle depth cue only; avoid volumetric fog that reduces text contrast.
- Negative space: preserve the left or upper-left region for hero copy and the lower region for scroll affordances.

## Scene layers

1. `Environment_Backdrop` — static background and gradient falloff.
2. `Environment_Ground` — contact surface, shadow catcher and optional reflection.
3. `Environment_Architecture` — low-detail slabs and frames.
4. `Environment_Accent` — thin emissive or colored elements used sparingly.
5. `Environment_Lights` — runtime lights rather than baked lights where possible.

## Camera and responsive behavior

- Desktop: character stage occupies roughly 42% of the hero width.
- Tablet: reduce architectural elements and keep the avatar stage below or beside the copy depending on available width.
- Mobile: prioritize copy readability; reduce to one hero light, one ground contact shadow and a simplified character crop.
- Use camera presets rather than continuous parallax. The canvas should never push the page into horizontal overflow.

## Visual constraints

- No decorative object should be introduced unless it clarifies scale, depth or the portfolio narrative.
- Keep the environment visually quieter than the character and typography.
- Prefer geometry and lighting over texture-heavy decoration.
- Every stage element must remain optional so the scene can degrade gracefully on low-power devices or reduced-motion preferences.
