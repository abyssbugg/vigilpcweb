# Project memory

## Product intent & audience

- VigilPC: desktop app that prevents computers from sleeping; site is its product marketing site.
- Site showcases: engineering modernization, configurable sleep-prevention modes (e.g. "Display + Idle"), and transparent platform limitations.
- Audience: Windows/macOS/Linux users needing reliable sleep prevention — power users, developers, IT, productivity-focused.

## Brand personality & voice

- Modern, technical, transparent — openly labels illustrations and admits real behaviour varies by mode/platform/settings.
- Green is the core identity color; "keeping watch" / vigilance is a recurring narrative metaphor.
- Motion: cinematic, restrained, storytelling-driven; depth is a showpiece, never at the cost of readability or honesty.

## Visual design & UX direction

- Green-tinted "liquid glass" primary CTAs (header, hero, release) with Framer Motion hover/press feedback.
- Cinematic 3D hero: app window at ≤12° tilt, layered depth (green glow behind, "On your terms" caption front), parallax on angle change; entrance tip-up, scroll-driven rotation to face viewer with a light-band sweep.
- New centrepiece: fixed-viewport scrolling story "What sleep interrupts" (~3 screens of scroll) between use-case strip and Features — a 3D desktop monitor turns in space through three chapters: (1) download + "Display sleeps in 0:30" countdown, (2) screen fades to black, room darkens, download "Waiting", (3) green ripple wakes it, tray icon lights, status "Staying awake · Display + Idle", download hits 100%.
- Story details: captions blur/slide between chapters, 3-dot progress rail, "Illustration only" honesty note, chapter text screen-reader readable; reduced-motion fallback = simple 3-chapter list beside awake monitor.
- This story is the one sanctioned place for bigger 3D angles and extra glow (updated in `style.md`); hero still caps at 12°, no mouse-follow tilt.
- Section spacing normalized so the story has no extra gaps; all preview controls stay interactive over 3D scenes.
- Accessibility: motion disabled for reduced-motion and via "Pause preview motion" control. Lucide React icons; glassmorphism on green identity.

## Decisions, constraints & rationale

- Installed `framer-motion`; updated `lucide-react`. Vite + React JSX, Tailwind, `@/` alias.
- 3D hero + scrolling-story rules documented in `style.md`.
- Story placed after use-case strip as narrative bridge into Features; fixed scroll-choreography chosen over scattered effects.
- Honesty labels on illustrative animations to match transparent brand positioning.
- 14 dependency vulnerabilities (9 high) from install remain unresolved — known debt.
- Motion verified only via successful build; assistant cannot see rendered motion — user asked to scroll-test on desktop and phone.

## Open questions & assumptions

- Concrete platform limitations and mode names/descriptions still needed for accurate copy (assumed OS-level sleep API constraints; "Display + Idle" seen in story status).
- Scrolling story awaits user's visual review (subtlety, pacing, angles); follow-up idea: monitor reappearing awake in the download section.
- Dependency vulnerabilities should be audited before production deploy.
- Full responsive/cross-device visual QA pending.