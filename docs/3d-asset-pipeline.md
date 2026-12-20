# 3D Asset Pipeline

Phase 2 preparation only. No GLB files are included yet, and no 3D runtime dependency is loaded by the site.

## Expected asset structure

```text
public/
  models/
    character/
      character.glb
    environment/
      environment.glb
  textures/
    character/
    environment/
  images/
    projects/
    social/
```

The folders can remain empty until approved assets are sourced. Do not commit zero-byte or renamed files pretending to be GLB assets.

## Recommended GLB structure

- Keep character and environment in separate GLBs so the hero can load the character independently and defer environment detail.
- Use named roots (`Character_Root`, `Environment_Root`) and predictable child collections.
- Apply transforms, remove unused cameras/lights, and validate material assignments before export.
- Keep animation clips in the character file and use exact state names from `character-spec.md`.
- Include source/license records alongside the asset in project documentation, not inside public URLs.

## Texture requirements

- Prefer procedural or vertex-based color when it gives the same result.
- Use 1K textures for the hero character by default; reserve 2K for a demonstrably visible material detail.
- Keep texture channels packed where the authoring tool and renderer support it.
- Prefer compressed GPU-friendly delivery such as KTX2/Basis when the Phase 3 renderer pipeline is selected.
- Do not use large uncompressed PNG or TIFF textures in the runtime path.

## Optimization and budgets

Initial budget targets, to be validated against the final art direction:

- Hero character: 25k–60k triangles, with a lower-detail mobile variant if needed.
- Environment: 10k–30k triangles for visible hero geometry.
- Materials: 4–6 character materials and 3–5 environment materials.
- Total initial download target: keep the first 3D scene under roughly 2–4 MB compressed where quality permits.
- Avoid duplicate geometry, hidden meshes, morph targets and animation clips that are not used.

These are art-direction targets, not measured assets. They should be checked with the final GLB files before integration.

## Loading strategy for Phase 3

1. Keep the Phase 1/2 HTML and CSS hero usable without a canvas.
2. Add the canvas behind a dedicated client-only `AvatarStage` boundary.
3. Dynamically import the 3D scene with server-side rendering disabled for the browser-only renderer.
4. Load the character first; defer environment detail until the hero is interactive.
5. Use a stable reserved stage height to prevent layout shift.
6. Provide a CSS fallback for reduced motion, unsupported WebGL and low-power devices.
7. Dispose geometries, textures and renderer resources on unmount.

## Mobile constraints

- Respect `prefers-reduced-motion` and provide a static or low-motion stage.
- Reduce device pixel ratio and shadow quality on small screens.
- Hide non-essential architecture before hiding the character.
- Never block the first contentful render on a 3D asset request.
- Test on a mid-range mobile device before enabling scroll-linked camera work.
