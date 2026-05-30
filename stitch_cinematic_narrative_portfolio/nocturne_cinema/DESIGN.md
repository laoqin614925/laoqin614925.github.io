---
name: Nocturne Cinema
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5b2'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907e'
  outline-variant: '#4d4637'
  surface-tint: '#e6c364'
  primary: '#e6c364'
  on-primary: '#3d2e00'
  primary-container: '#c9a84c'
  on-primary-container: '#503d00'
  inverse-primary: '#755b00'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#b9c4ff'
  on-tertiary: '#1e2b66'
  tertiary-container: '#9ba8eb'
  on-tertiary-container: '#2e3b77'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe08f'
  primary-fixed-dim: '#e6c364'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#584400'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#dde1ff'
  tertiary-fixed-dim: '#b9c3ff'
  on-tertiary-fixed: '#041451'
  on-tertiary-fixed-variant: '#35437e'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  body-text: '#CCCCCC'
  ink-black: '#121212'
  cinema-gold: '#c9a84c'
  deep-grey: '#1E1E1E'
  film-grain-tint: rgba(255, 255, 255, 0.03)
typography:
  display-xl:
    fontFamily: anybody
    fontSize: 96px
    fontWeight: '800'
    lineHeight: 100px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: anybody
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: anybody
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
  headline-ch:
    fontFamily: notoSerif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: 0.1em
  body-md:
    fontFamily: hankenGrotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  label-sm:
    fontFamily: hankenGrotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.2em
spacing:
  margin-page: 4rem
  margin-mobile: 1.5rem
  gutter-grid: 2rem
  unit: 8px
---

## Brand & Style

This design system evokes the atmosphere of a dark cinema hall at midnight—quiet, immersive, and high-stakes. It is tailored for a filmmaker and AI creator whose work sits at the intersection of traditional storytelling and futuristic technology.

The design style is **Editorial Minimalism** with **Tactile** accents. It prioritizes dramatic whitespace (blackspace), extreme typographic contrast, and subtle grain textures that mimic 35mm film stock. The interface feels less like a website and more like a high-end digital monograph or a curated film program. Every interaction should feel intentional and weighted, using light and texture rather than color to guide the eye.

## Colors

The palette is strictly nocturnal, designed to make content and gold accents "pop" like light hitting a dark screen.

- **Primary Background (#121212):** A deep, matte ink black. It serves as the canvas for all visual storytelling.
- **Accent (#c9a84c):** Cinematic Gold. Used sparingly for critical pathways, progress indicators, and decorative connectors to signify premium quality and craftsmanship.
- **Typography:** Headlines utilize pure White (#FFFFFF) for maximum impact and readability. Body copy uses Light Grey (#CCCCCC) to reduce eye strain and maintain the atmospheric "low-light" feel.
- **Neutral Layers:** Darker shades of grey (#1E1E1E) are reserved for subtle surface differentiation, like card backgrounds or hover states, ensuring they never compete with the primary background.

## Typography

The typography system relies on a high-contrast pairing of a bold, variable English Sans-Serif and an elegant Chinese Serif.

- **English Headlines:** Use **Anybody**. It provides an aggressive, editorial weight that feels contemporary and "loud." It should be set with tight letter spacing for maximum impact.
- **Chinese Headlines:** Use **Noto Serif SC**. It adds a layer of literary sophistication and tradition, contrasting the technical nature of the English font.
- **Body Text:** Use **Hanken Grotesk**. It is a clean, hyper-modern Sans-Serif that disappears into the reading experience, ensuring the AI and film-related descriptions are legible and professional.
- **Scale:** Large display sizes are encouraged. Use the `display-xl` for project titles and "hero" moments to create a sense of scale.

## Layout & Spacing

The layout philosophy follows an **Asymmetric Magazine Grid**. It rejects standard symmetrical columns in favor of a dynamic, rhythmic flow that mimics the pacing of a film edit.

- **Asymmetry:** Elements should rarely align perfectly across the horizontal axis. Shift text blocks and images (placeholders) slightly off-center to create visual tension.
- **Vertical Navigation:** A floating vertical dot-nav sits on the left or right margin, acting as a scrub-bar through the creator's timeline.
- **Vertical Timelines:** Use parallel vertical lines in Cinematic Gold to connect chronological events. These lines should be thin (1px) and punctuated by small, sharp nodes.
- **Breakpoints:**
  - **Desktop:** 12-column grid, 64px margins. Content is staggered.
  - **Tablet:** 8-column grid, 40px margins. Parallel timelines stack into a single sequence.
  - **Mobile:** 4-column grid, 24px margins. Shift to a more linear, vertical storytelling model while maintaining large, bold typography.

## Elevation & Depth

Depth is created through **Tonal Layers** and **Subtle Textures** rather than shadows.

- **Background Grain:** A global, low-opacity grain overlay (film noise) should be present across the entire UI to prevent the black from feeling "dead."
- **Surfaces:** Use `#1E1E1E` for interactive surfaces like input fields or card backgrounds. Do not use drop shadows; instead, use 1px borders in Cinematic Gold or Deep Grey to define edges.
- **Light Floods:** Use very soft, large-radius radial gradients of Gold (#c9a84c at 5% opacity) in the background behind major sections to create a "stage light" effect.
- **Interactive States:** Hovering over elements should trigger a "glow" effect (subtle gold outer stroke) rather than a lift or shadow.

## Shapes

The shape language is strictly **Sharp (0px)**.

The design avoids rounded corners to maintain a professional, architectural, and serious tone. Every image placeholder, button, and skill node should have crisp 90-degree angles. This reinforces the "editorial" look of a printed magazine or a technical film-strip.

Skill tree nodes are represented by small squares (8px x 8px) connected by 1px horizontal and vertical gold lines.

## Components

- **Floating Vertical Navigation:** Minimalist dots on the screen edge. On hover, they reveal a small `label-sm` text in gold. Active state is a small gold square.
- **Parallel Timelines:** Two vertical 1px gold lines. The left side represents "Filmmaking" and the right "AI Research." Connecting horizontal lines appear where the two disciplines intersect.
- **Buttons:** Sharp-edged boxes with a 1px white or gold border. Text is `label-sm`. Hover state fills the box with the border color and flips the text to black.
- **Input Fields:** A single 1px bottom border in grey. On focus, the border turns gold. No background fill.
- **Skill Tree Nodes:** Small square nodes that expand into a tool-tip style card on click. The card uses the `#1E1E1E` background and a 1px gold border.
- **Image Placeholders:** Use dark grey (#1E1E1E) with a heavy grain texture and a centered 1px gold icon representing the media type (e.g., a camera for film, a node for AI).
- **Magazine Cards:** Elements in the grid should vary in aspect ratio (some 16:9, some 4:5, some 1:1) to keep the layout unpredictable and engaging.