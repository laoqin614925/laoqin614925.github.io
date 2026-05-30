# Stitch Prompt — Personal Portfolio Website Prototype

## Overview

Design a **single-page, cinematic personal portfolio website** for a creative professional working at the intersection of **filmmaking and AI**. The page follows a **three-act narrative scroll structure**, inspired by the atmosphere of a late-night cinema. Reference visual style: [minhpham.design](https://minhpham.design/) — bold typography, dark mood, editorial layout, personality-driven copy. **No photos or portraits anywhere on the page.**

---

## Visual Style

- **Overall mood**: Dark cinema hall at midnight — deep blacks, controlled contrast, purposeful negative space
- **Background**: `#121212` (ink black / deep charcoal)
- **Accent / interactive color**: `#c9a84c` (cinematic gold — used for highlights, hover states, tags, underlines)
- **Body text color**: `#CCCCCC` (light grey)
- **Chinese headings**: Serif typeface (storytelling tone, e.g. Noto Serif SC style)
- **English headings**: High-contrast bold sans-serif (similar to editorial display fonts)
- **Body copy**: Clean sans-serif (rational, restrained)
- **Layout**: Large whitespace, vertical breathing room, slow reveal rhythm

---

## Navigation

- **Floating right-side vertical nav** — three dot indicators only (no labels, no hamburger menu)
- **Behavior**: Semi-transparent at rest (`opacity: 0.3`), fades to full opacity on mouse proximity
- **Active state**: Current section dot glows in `#c9a84c`
- **Scroll sync**: Dot highlight updates automatically as the user scrolls through acts
- **Click behavior**: Smooth anchor scroll to corresponding act

---

## Page Structure — Three-Act Narrative

---

### 🎬 Hero / Opening (Before Act One)

- Full-viewport dark background
- **Main headline** appears character by character with 300ms staggered fade-in:
  > "Light. Code. Story."  
  *(or a similar cinematic one-liner — large, serif, centered or left-aligned)*
- Subtitle in small grey sans-serif: e.g. *"Filmmaker × AI Creator"*
- No loading screen — headline animation IS the opening
- Faint horizontal rule or single accent line below subtitle in gold

---

### Act I — "光影手记 / Work"
*Subtitle: The dual evolution — Image Era & Intelligence Era*

**Layout concept:**
- Two parallel vertical timelines side by side
  - **Left track**: "影像纪 / Film Works" — cinematic projects, video direction, storytelling work
  - **Right track**: "智能纪 / AI Works" — AI tools, data annotation, AI-generated content work
- Each entry is a **minimal card**: project title (large serif), short descriptor (grey sans-serif), year tag
- **Hover effect**: On hover over a project title, a **low-saturation, desaturated film still placeholder** (dark grey rectangle with grain texture — no real image) subtly fades in behind the card
- Timeline connector: thin vertical gold line running down each track
- Section heading: Large display text "WORK" with Chinese subtitle "光影手记" in smaller serif below

---

### Act I → Act II Transition

- Full-width black interlude panel
- Single centered gold sentence in serif italic:
  > *"Every frame is a decision. Every model is a frame."*
- Large whitespace above and below

---

### Act II — "进化的刻度 / Learn"
*Subtitle: Multi-branch skill tree*

**Layout concept:**
- **Skill tree visualization** — branching node-and-line diagram (SVG-style)
- Root node at center or top: "Creative × Technical"
- Branches split into skill clusters: e.g. *Film Production*, *AI & Data*, *Scripting & Editing*, *Motion & Visual*, *Tools & Workflow*
- Each branch has 3–5 leaf nodes (specific skills or tools)
- **Scroll animation**: As the section enters viewport, connector lines slowly "grow" outward from root to leaves
- **Hard stats row** below the tree — key metrics in large bold numbers with odometer/count-up animation:
  - `20,000+` labeled "Frames Annotated"
  - `50+` labeled "Projects Directed"
  - *(Add 1–2 more relevant metrics in same style)*
- Numbers animate like a rolling ticker/stopwatch when scrolled into view
- Section heading: "LEARN" with Chinese subtitle "进化的刻度"

---

### Act II → Act III Transition

- Full-width interlude
- Single centered serif italic quote:
  > *"Tools change. The eye stays the same."*
- Generous whitespace

---

### Act III — "底色 / Live"
*Subtitle: Character depth & life principles*

**Layout concept:**
- Editorial magazine-style layout — asymmetric columns
- Left: A **manifesto block** — 3–5 short bold statements about personal values, creative philosophy (e.g. *"Honest images over beautiful lies."*)
- Right: A **personality mosaic** — small tag-style chips or short phrases describing who this person is outside of work (interests, side identities, life stances)
- Bottom area: **Contact / Connect block**
  - Email address in large gold monospace text
  - One-liner below: *"100% chance I read it."*
  - Social links as minimal text labels (no icons): Bilibili · WeChat · LinkedIn · GitHub
- Section heading: "LIVE" with Chinese subtitle "底色"

---

### Footer

- Minimal single line, centered
- Small grey text: *"Designed in the dark. Built for the light."*
- Year

---

## Scroll Behavior

- **Scroll snap**: Each act snaps into view as user scrolls (CSS scroll-snap or equivalent)
- Smooth, deliberate — no jarring jumps
- Transition zones (interlude panels) are part of the snap flow

---

## Interaction Summary

| Element | Behavior |
|---|---|
| Hero headline | Staggered character fade-in, 300ms interval |
| Right nav dots | Semi-transparent → gold on hover / active section |
| Project title hover (Act I) | Desaturated dark placeholder visual fades in |
| Skill tree lines (Act II) | Lines grow from root to leaves on scroll-enter |
| Stat numbers (Act II) | Count-up / odometer animation on scroll-enter |
| Scroll | Snap-to-section, smooth anchor on nav click |

---

## Prototype Requirements for Stitch

- Generate **desktop-first layout** (1440px wide reference)
- All text content is placeholder/representative — focus on **layout, hierarchy, and spacing**
- **No photos, portraits, or real images** — use dark textured rectangles or abstract shapes as placeholders where visuals would appear
- Represent the **scroll snap sections** as separate artboard frames or clearly divided sections
- Show **hover states** for nav dots and project cards as separate component states
- Use the exact color tokens: `#121212` bg · `#c9a84c` accent · `#CCCCCC` text
- Apply cinematic gold sparingly — only for accents, not backgrounds
