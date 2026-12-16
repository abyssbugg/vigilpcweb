# VigilPC Web — Style Constitution

Status: DRAFT FOR APPROVAL. No implementation until approved.
Scope: this website only. The desktop app and its repository are out of scope.
Principle: evolve, don't redesign. Get uniqueness from typography, spacing, composition and product presentation, not from more effects.

---

## 0. Audit findings

1. **One surface everywhere.** About 12 areas use the same rounded, bordered, green-tinted panel (24px radius): feature cards, quality card, comparison, reviews, requirements, release notes, FAQ items, download. This is the biggest reason the page looks generated.
2. **Too many pills.** Tabs, chips, tour button, stop button, floating note, release tag and review status are all fully rounded.
3. **The same section formula, repeated.** Uppercase eyebrow, then a two-line heading with a muted second line, then a paragraph on the right. Used in 7 sections.
4. **Text too small.** Many labels are 7–9px (inside the preview, footer and notes). That is below a readable minimum.
5. **Crowded preview.** Two orbits, an ambient glow, a ground shadow, a floating note and a floating badge all surround a window that also floats.
6. **Repetition.** The four modes are explained 4 times (feature card, details, comparison, FAQ). Platform caveats appear in 5 places.
7. **Competing glow.** The download panel is the loudest glow on the page and competes with the hero.
8. **Hero links.** The primary button plus "See how it works" is acceptable, but only if the link stays a quiet text link.

---

## 1. Typography

- **Display: Plus Jakarta Sans (variable).** Only for headings at 22px and above, stats and step numerals. It is slightly wide and warm, which gives VigilPC a voice of its own without being trendy.
- **Text: Inter (variable).** Used for everything else: body, navigation, buttons, labels, tables and the product preview UI, so the preview reads like a real desktop app.
- **Fonts are self-hosted.** No external font requests.
- **Weights:** 400 for body, 500 for UI, labels and h3, 600 for h1, h2 and buttons. Nothing above 600.

| Role | Desktop / Mobile | Line height | Tracking | Measure |
|---|---|---|---|---|
| Hero h1 | 64 / 42 | 1.05 | -0.035em | ~11ch per line |
| Section h2 | 40 / 30 | 1.12 | -0.025em | max 18ch |
| Lead | 18 / 16 | 1.55 | 0 | max 52ch |
| h3 | 18 / 17 | 1.3 | -0.01em | — |
| Body | 15 / 15 | 1.6 | 0 | max 64ch |
| Supporting | 13 | 1.55 | 0 | max 60ch |
| Label / metadata | 12, 500 | 1.4 | 0.04em | uppercase only if 3 words or fewer |

- **Minimum size:** 12px everywhere. The only exception is 11px for window chrome (the title bar) inside the preview.
- **Numbers:** timers, stats and table numbers use tabular numerals.
- **Muted second-line headings:** allowed only in the hero and the download section.

## 2. Color and contrast

Keep the existing palette.

- **Page and surfaces:** `--ink-950 #0d100f` (page), `--ink-900 #121611` (raised), `--ink-850 #171d14` (surface)
- **Lines:** `--line #2b3424`, `--line-strong #43543a`
- **Text:** `--text #ecefec`, `--text-2 #b3bdab` (body), `--text-3 #8e9a86` (meta, must be at least 4.5:1 on page)
- **Accent:** `--mint #bfe99a`, `--mint-text #c3ed99`, `--mint-deep #7a9a5e`
- **Status, for real states only:** warning `#e2c27a`, error `#e88a7c`

Rules:

- Mint marks one focal element per viewport, such as the primary button, the active mode or one key word.
- Never use mint for body paragraphs.
- No new hues.
- Gradients only fade mint light to transparent. Never blend two hues.
- Contrast: body text at least 4.5:1, large text at least 3:1.

## 3. Spacing

- **Base unit:** 8px. Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Between major sections:** 128 on desktop, 80 on mobile.
- **Between related sections** (e.g. comparison into reviews): 64 / 48.
- **Inside a section:** heading to body 16–24, body to component 32–48.
- **Container:** 1200 max. Line lengths are controlled by the measure limits in §1, not by boxes.

## 4. Layout and composition

Grid: 12 columns with 24px gutters on desktop, 4 columns on mobile.

**Section types**

| Type | Name | Description |
|---|---|---|
| A | Editorial | Large heading over about 7 columns. Body offset beside or below it. No box. |
| B | Product moment | Dominated by the visual, with one light source and minimal text. |
| C | Index / list | Rows separated by 1px hairlines with a number or label in the left gutter. No cards. |
| D | Split | 5/7 columns, with a sticky heading on desktop. |
| E | Data | A table or spec grid with hairlines. |

Rules:

- The same type never appears twice in a row.
- Cards are allowed only for discrete interactive objects, at most one card group per screen.
- Asymmetry is intentional: text starts on column 1 while visuals may overhang to the edge.

## 5. Surfaces, borders, radius and shadow

- **Radius:** 6 for inputs and chips, 10 for buttons and controls, 16 for panels, 20 for the app window and dialog. Nothing larger.
- **Fully round:** only status dots and the tour progress track.
- **Borders:** 1px `--line` by default. `--line-strong` on interactive hover. Mint borders only on the selected state.
- **Shadow:** one recipe, used only on elevated objects (app window, dialog, floating caption): `0 24px 60px rgb(0 0 0 / .45)` plus a 1px inset top highlight `rgb(229 255 210 / .12)`.
- **Glass:** only on the primary buttons and the preview title bar. Blur 12px or less.
- **Glow:** at most two light sources on the page, the hero preview and the download section. Opacity 0.12 or less.
- **Default:** most sections have no surface at all. Text sits on the page with hairline separators.

## 6. Motion

**Timing:** ease `cubic-bezier(.22,1,.36,1)`. Fast 180ms (hover, press), base 320ms (tabs, accordion, panels), enter 650ms (reveals). Stagger 80ms, at most 4 items.

| Motion | Rule |
|---|---|
| Reveal | Opacity 0 to 1, rising 14px. Plays once. Only the section heading and one main group, not every child. |
| Hover | Lift 2px at most. Prefer a border or color change over movement. |
| Press | Scale to 0.97. |
| Ambient | Preview float (8px over 11s) and glow drift (14s). Paused when offscreen, on hover or focus, by the pause control, and when the tab is hidden. |
| Mode change | The selected indicator slides between rows. Context text crossfades over 320ms. |
| 3D product stage | Hero preview only. It rests at a slight angle (about 9° tilt, 11° turn) with depth layers: back glow, window, caption floating in front. It glides in over 1.3s on load and turns to face the viewer as you scroll, with one light sweep across the glass. Off for reduced motion and when the visitor pauses preview motion. |
| 3D section reveal | Sections tip up from a 5° tilt as they enter, once only. |

- **3D limits:** scroll-linked 3D is reserved for the hero stage and the "What sleep interrupts" story. No cursor-driven tilt. Preview angles never exceed 12°, so text stays readable.
- **Scroll story:** one pinned chapter sequence (about 3.4 screens tall). A 3D monitor turns up to 22° while the caption beside it stays flat and readable. It has three chapters: working, the display sleeping (the room dims), and VigilPC waking it (one green ripple and a bloom, the page's third and only extra light source). It always carries an "Illustration only" note. With reduced motion it becomes a static three-step list next to the awake state.

- **Banned:** parallax, cursor-following effects, autoplaying carousels, looping or typing text, bounce easing.
- **Reduced motion:** no ambient motion, no reveals (content is visible immediately), no tour autoplay, and instant state changes.

## 7. Product presentation

- The preview is the centerpiece. Nothing else in the hero competes with it.
- Remove both orbits and the floating note. Keep one floating caption tied to the product.
- Preview text is at least 12px so it reads like a real app.
- The disclaimer is always visible: "Interactive demonstration · does not change your device".
- No invented features. The preview only shows: four modes, timed duration, Session and Settings tabs, log level, elapsed time, start/stop and the mode tour.
- Modes shown elsewhere on the page reuse the preview's row style instead of a new card design.

## 8. Responsive behavior

- **Breakpoints:** 600 / 900 / 1200 / 1440.
- **Below 900:** the hero stacks, text first, then the preview at full width (max 480).
- **Tables:** scroll sideways with an edge fade. Below 600, rows stack.
- **Touch:** targets at least 44×44px. No information that only appears on hover.

## 9. Accessibility

- **Focus:** a visible 2px mint outline with a 3px offset on every interactive element.
- **Keyboard:** arrow keys for tabs and accordion. The dialog traps focus, Esc closes it, and focus returns to the button that opened it.
- **Screen readers:** a polite announcement only when the preview session status changes.
- **State:** never shown by color alone. The selected mode also shows a check.
- Minimum 12px text and the contrast levels in §2.

## 10. Banned patterns

- Default shadcn or generic AI-SaaS look.
- More than one card grid per screen.
- Panels with a radius of 24px or more.
- Pills for anything other than status or progress.
- An eyebrow label on every section (at most 4 on the page).
- Muted-second-line headings outside the hero and download section.
- Decorative orbits or blobs.
- More than 2 glow sources.
- Text under 12px.
- A second hero button.
- Emoji icons or stock photos.
- Invented reviews, ratings, requirements or download links.
- Any hue outside the palette.

---

## 11. Layout specification, section by section

1. **Header.** Logo, 4 links and one compact glass "Get VigilPC" button. It starts transparent and turns solid with a hairline once you scroll. Links get a sliding underline on hover.
2. **Hero (types B and A).** Left, 5 columns: one short label, a three-line h1, a two-line lead, the primary button with a quiet text link, and the platform line. Right, 7 columns: the preview, slightly overhanging, with one light source and one caption. Orbits and the floating note are removed.
3. **Use-case strip.** One hairline-bounded line in Inter 14, with mint dot separators and no label.
4. **Features (type D).** A sticky heading on the left. On the right, three feature rows (icon, title, sentence, an "Explore" disclosure, and an inline mini visual) separated by hairlines instead of three cards.
5. **How it works (type C).** Three steps with the existing progress line. Numerals in Plus Jakarta Sans at 40px in deep mint.
6. **Engineering and platforms (type A).** A large editorial statement. The engineering snapshot is the only card on this screen, with 164 / 20 in large numerals and the platform note below a hairline.
7. **Comparison (type E).** A table with no outer card and hairline rows. The mode-name column uses Plus Jakarta Sans. The caveat sits beneath it.
8. **Reviews.** One editorial line and a single hairline row: "No verified reviews published yet." This replaces the large empty card. A smaller presence is more honest.
9. **Requirements (type E).** macOS, Windows and Linux in three columns divided by vertical hairlines, with no cards. The disclaimer becomes a footnote row.
10. **Release notes (type C).** The date in the left gutter, highlights as rows, and the limitations disclosure below.
11. **FAQ (type D).** A sticky heading on the left. Questions as hairline rows instead of boxes, with a plus icon that turns into a minus.
12. **Download (second light moment).** Centered with generous space, a reduced glow, and one glass button that opens the dialog.
13. **Footer.** One hairline row.
14. **Download dialog.** Radius 20. Platform choice becomes a segmented control instead of three cards, followed by the caveat and the release link.

## 12. Component sourcing plan (after approval)

- **What's needed:** accessible tabs, accordion, dialog and a segmented control. Custom versions of all four already exist with keyboard support.
- **Plan:** review the behavior and focus handling in shadcn (Radix) and fill any gaps inside the existing components. Look at beui and rareui only for small interaction details such as press feedback and the segmented-control indicator.
- **Dependencies:** none expected. No default library styling ships.

## 13. Verification limits

- This environment has no browser, so screenshots and the visual anti-generic review loop can't be captured here.
- Verification will cover the build, typecheck, lint and checks of the rendered markup.
- Visual review of desktop and mobile has to happen in the live preview.
