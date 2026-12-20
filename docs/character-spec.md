# Stylized Character Specification

Phase 2 art direction for the future avatar, updated for Phase 3 now that an approved reference photograph has been supplied. The image itself remains private; visible reference notes are recorded in `docs/phase-3-reference-status.md` and should guide the authored likeness without inventing unsupported characteristics.

## 1. Appearance and silhouette

- Stylized contemporary human with natural, believable proportions and a calm, confident stance.
- Clear head, shoulders, torso and hand silhouette at the hero camera distance.
- Simplified but recognizable facial features based only on the approved reference; the character should read as a designed digital persona rather than a photorealistic portrait.
- Neutral expression and restrained pose so the asset can support future idle, focus and gesture states.
- Avoid unapproved gendered, cultural or identifying details beyond the supplied reference.

## 2. Proportions

- Target approximately 7.5–8 heads tall with slightly simplified hands and feet for reliable readability.
- Keep shoulders, elbows, wrists, hips and knees on clean deformation loops.
- Use a centered origin at the floor between the feet; the avatar should stand on a predictable ground plane.
- Keep the silhouette readable in a three-quarter view and in a reduced mobile crop.

## 3. Clothing

- Contemporary dark studio outfit: structured overshirt or cropped technical jacket, simple base layer, tapered trousers and understated footwear.
- Primary garment values should sit between charcoal and near-black; use teal only as a small trim or material break.
- Avoid logos, brand marks and detailed accessories that increase texture cost or imply unapproved affiliations.
- Clothing should be authored as separate meshes where practical for future material variation.

## 4. Materials

- Physically based materials with restrained roughness variation and no baked-in bloom.
- Skin, if visible, should remain stylized and matte rather than hyper-real.
- Fabric: high roughness, low specular, subtle normal detail.
- Technical garment: medium roughness with controlled edge response.
- Accent material: teal emissive response should be optional and extremely low intensity.
- Keep material count low; target 4–6 materials for the complete character.

## 5. Lighting

- Key: large, soft electric-teal source from camera-left/front.
- Rim: low-intensity violet source from rear camera-right to separate the silhouette.
- Fill: neutral charcoal environment light, never pure black.
- Optional narrow floor reflection or contact shadow; no full-scene fog that competes with the typography.
- The final look should remain legible without bloom or post-processing.

## 6. Camera direction

- Primary hero: 35–50mm equivalent, three-quarter view, eye line slightly above the camera center.
- Secondary scroll states: front-neutral, three-quarter-left and three-quarter-right; keep framing stable across transitions.
- Keep the head and torso within the central 60% of the stage so mobile crops can simplify without clipping.
- Do not animate the camera continuously. Use a small number of intentional, scroll-linked compositions in Phase 3.

## 7. Animation states

Required initial states:

1. `avatar_idle` — subtle breathing and micro weight shift; loop 6–8 seconds.
2. `avatar_focus` — small head and hand adjustment; loop 5–7 seconds.
3. `avatar_gesture_left` — restrained one-arm gesture toward the content; 1.5–2 seconds.
4. `avatar_gesture_right` — mirrored restrained gesture; 1.5–2 seconds.
5. `avatar_wave` — optional short greeting; only use if it supports the final narrative.
6. `avatar_reset` — clean return to neutral; 1–1.5 seconds.

All clips should start and end on the same rest pose where possible. Provide a skeleton with consistent bone names and baked transforms; avoid animation logic embedded in the export.

## 8. GLB requirements

- One production `.glb` with a named root: `Character_Root`.
- Skeleton root: `Armature`; mesh collection: `Character_Geometry`; optional accessory collection: `Character_Accent`.
- Apply transforms before export, preserve real-time scale, and remove hidden cameras, lights and unused collections.
- Export only approved animations with the exact names above.
- Include a small preview render and a license/source note outside the GLB before integration.
- Validate in a standalone GLB viewer before adding it to the Next.js bundle.
