# Project memory

## Product intent & audience

- VigilPC is a desktop application that prevents computers from sleeping.
- Website is a product marketing site redesign showcasing: latest engineering modernization, configurable sleep-prevention modes, and transparent communication of platform limitations.
- Audience: desktop users (Windows/macOS/Linux) needing reliable sleep prevention; likely power users, developers, IT, and productivity-focused individuals.

## Brand personality & voice

- Modern, technical, and transparent — openly acknowledges platform limitations rather than hiding them.
- Green is the core brand/identity color.
- Motion personality: cinematic and restrained — 3D depth used as a showpiece, never at the cost of readability.

## Visual design & UX direction

- Green-tinted "liquid glass" button style for primary CTAs (header, hero, release buttons), with Framer Motion hover/press feedback.
- Cinematic 3D hero preview: app window rendered at a slight angle (~12° max) with layered depth — soft green glow behind, "On your terms" caption floating in front; layers parallax against each other as angle changes.
- Motion choreography (Framer Motion):
  - Entrance: window tips up from a steeper angle on load, then settles.
  - Scroll-driven: window rotates to face the viewer, rises slightly, and a soft light band sweeps across its glass.
  - Sections: gentle tip-up from a small tilt on first viewport entry.
- All preview controls remain interactive over the 3D scene.
- Accessibility: all 3D/motion disabled for reduced-motion preferences and via a "Pause preview motion" control.
- Deliberately avoided: mouse-follow tilt, angles beyond 12°, anything that harms readability.
- Lucide React for icons; glassmorphism accents on green identity; production-quality, non-cookie-cutter aesthetic.

## Decisions, constraints & rationale

- Installed `framer-motion` and updated `lucide-react` to enable glass button effects and cinematic 3D motion.
- 3D hero rules documented in `style.md` for consistency in future changes.
- Angles capped at 12° and mouse tilt omitted to keep the preview readable.
- Framework: Vite + React with JSX, Tailwind CSS, and `@/` path alias for imports.
- 14 dependency vulnerabilities (9 high) reported during install remain unresolved — known technical debt.
- Motion was verified only via successful build/render; assistant could not visually confirm motion — user asked to scroll-test.

## Open questions & assumptions

- Specific platform limitations to surface on the site are not yet detailed (assumed OS-level sleep API constraints).
- Configurable sleep-prevention modes need concrete naming/descriptions for accurate marketing copy.
- Dependency vulnerabilities (14, incl. 9 high) should be audited before production deployment.
- 3D motion feel (subtlety, angles) awaits user's visual review; stronger angles or hover tilt are offered follow-ups.
- Full responsive and cross-device visual QA is still pending.