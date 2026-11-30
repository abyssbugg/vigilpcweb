# Project memory

## Product intent & audience

- VigilPC is a desktop application that prevents computers from sleeping.
- Website is a product marketing site redesign showcasing: latest engineering modernization, configurable sleep-prevention modes, and transparent communication of platform limitations.
- Audience: desktop users (Windows/macOS/Linux) needing reliable sleep prevention; likely power users, developers, IT, and productivity-focused individuals.

## Brand personality & voice

- Modern, technical, and transparent — openly acknowledges platform limitations rather than hiding them.
- Green is the core brand/identity color.

## Visual design & UX direction

- Green-tinted "liquid glass" button style introduced for primary CTAs (header, hero, release buttons).
- Framer Motion powers subtle hover and press feedback animations on glass buttons.
- Reduced-motion preferences are respected (accessibility consideration).
- Lucide React is used for icons throughout.
- Aesthetic: modern, production-quality, non-cookie-cutter; glassmorphism accents on green identity.

## Decisions, constraints & rationale

- Installed `framer-motion` and updated `lucide-react` to enable liquid-glass button effects.
- Green-tinted glass finish chosen to align with brand identity while adding depth.
- Framework: Vite + React with JSX, Tailwind CSS, and `@/` path alias for imports.
- 14 dependency vulnerabilities (9 high) were reported during install and remain unresolved — flagged as known technical debt.
- Visual device testing was not performed in the current environment.

## Open questions & assumptions

- Specific platform limitations to surface on the site are not yet detailed (assumed OS-level sleep API constraints).
- Configurable sleep-prevention modes need concrete naming/descriptions for accurate marketing copy.
- Dependency vulnerabilities (14, incl. 9 high) should be audited and resolved before production deployment.
- Full responsive and cross-device visual QA is still pending.