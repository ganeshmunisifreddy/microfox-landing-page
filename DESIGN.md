---
name: Microfox Technologies
description: Software built like a product, lit warm out of the dark.
colors:
  ink: "#0b0c10"
  ink-raised: "#121419"
  hairline: "rgb(244 242 238 / 0.08)"
  hairline-strong: "rgb(244 242 238 / 0.16)"
  bone: "#f4f2ee"
  slate-muted: "#a9adb8"
  slate-quiet: "#7d8290"
  field-stroke: "#5f6470"
  field-stroke-hover: "#767b88"
  shard-off: "#2a2d36"
  fox: "#ff6701"
  amber: "#fe9d02"
  on-fox: "#140800"
  ember-shadow: "#220c04"
  ember-deep: "#6e2604"
  ember-burnt: "#d64e00"
  highlight-pale: "#ffd696"
  error-stroke: "#ff8a65"
  error-text: "#ffab91"
typography:
  display:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6.4vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'SHRP' 100"
  headline:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 3.6vw, 3.25rem)"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.03em"
    fontVariation: "'SHRP' 100"
  title:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
    fontVariation: "'SHRP' 100"
  title-index:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontVariation: "'SHRP' 60"
  lede:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 350
    lineHeight: 1.55
    fontVariation: "'SHRP' 0"
  body-large:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'SHRP' 0"
  body:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'SHRP' 0"
  label:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    fontVariation: "'SHRP' 0"
  fine:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    fontVariation: "'SHRP' 0"
rounded:
  none: "0px"
spacing:
  gutter: "40px"
  gutter-compact: "20px"
  section-y: "112px"
  section-y-compact: "80px"
  column-gap: "64px"
  nav-h: "76px"
  nav-h-compact: "68px"
  max-width: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.fox}"
    textColor: "{colors.on-fox}"
    rounded: "{rounded.none}"
    padding: "14px 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.on-fox}"
  button-ghost:
    backgroundColor: "rgb(244 242 238 / 0.06)"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 26px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "rgb(244 242 238 / 0.12)"
  button-small:
    padding: "10px 18px"
    height: "40px"
  input-field:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
    height: "48px"
  slab-panel:
    backgroundColor: "{colors.ink-raised}"
    rounded: "{rounded.none}"
  nav-bar:
    backgroundColor: "rgb(11 12 16 / 0.82)"
    textColor: "{colors.slate-muted}"
    height: "{spacing.nav-h}"
---

# Design System: Microfox Technologies

## Overview

**Creative North Star: "The Faceted Fox"**

The brand's own geometry is the architecture. The fox mark's flat folded planes, separated by dark gaps, are lit warm out of a near-black ground, and every other surface borrows from that same vocabulary: corners are cut, never rounded; markers are small triangular shards; structure is drawn with hairlines rather than boxes. The palette is a single heat ramp (deep brown through fox orange and amber to a pale highlight) set against cool ink and bone.

Density is calm and editorial. Sections are separated by one hairline and generous vertical air; content sits on a wide two-column grid where a heavy headline anchors one side and a typographic index, a lit object, or a form occupies the other. There is exactly one authored motion moment, the hero fox whose facet lighting follows the pointer; everything else moves only on hover, in 200 to 300ms.

The system refuses the category default it was built against: a headline over a free-floating glow blob, followed by rows of equal icon cards.

**Key Characteristics:**
- Near-black ink ground with bone text; orange heat reserved for the fox, key emphasis and actions.
- Geologica throughout, with the SHRP axis cranked to 100 on headings and left at 0 on reading text.
- Cut-corner clip-path silhouettes on buttons and slabs, echoing the logo's folded planes.
- Hairline dividers and typographic index rows in place of cards.
- One lit, pointer-following fox; all other motion is short hover feedback.

## Colors

A cool ink-and-bone neutral field with a single warm heat ramp taken directly from the logo.

### Primary
- **Fox Orange** (fox): Primary actions (button and submit fills), the triangular step shards, hovered service shards, text selection, the faint tint behind form-level errors, and the small service tag. It is the logo's own orange and the mid-point of the facet ramp.
- **Amber** (amber): Emphasis inside headlines (the hero's closing phrase), primary-button hover fill, inline links and email addresses, step numbers, hovered service names, the focus outline and the focused-field stroke.
- **On-Fox Brown** (on-fox): Text on orange and amber fills. Near-black with a warm cast so labels on the button read as part of the flame, not as a cold cutout.

### Secondary
- **Facet Ramp** (ember-shadow, ember-deep, ember-burnt, fox, amber, highlight-pale): The six stops the fox's facets are shaded through, from shadow to highlight. Used only to light the faceted fox (and its mark); it is not a general-purpose palette.

### Neutral
- **Ink** (ink): The page ground, form-field fills, inner slabs on raised sections, and the 3.5px gap stroke between fox facets.
- **Raised Ink** (ink-raised): One step up from the ground, for the Hapo slab and the whole contact section band.
- **Bone** (bone): Headings, body emphasis, field text. Warm off-white, never pure white.
- **Muted Slate** (slate-muted): Ledes, supporting paragraphs, labels in definition lists, inactive nav links, footer text.
- **Quiet Slate** (slate-quiet): The small cursor hint under the hero fox. Lowest-emphasis text that still meets contrast.
- **Hairline** (hairline, hairline-strong): Section dividers, index row rules, the proof-row rule, nav and footer borders at 8% bone; the process rule the steps hang from at 16%.
- **Field Stroke** (field-stroke, field-stroke-hover): Input borders at rest and on hover; strong enough to read as a boundary on ink.
- **Unlit Shard** (shard-off): Service-row shards at rest and the scrollbar thumb.
- **Error Coral** (error-stroke, error-text): Invalid-field border and inline field error text.

### Named Rules
**The Heat Is Earned Rule.** Orange and amber appear only on the fox, on key emphasis (one phrase per headline at most) and on actions or links. Body copy, surfaces and dividers stay in ink, bone and slate.

**The One Ramp Rule.** All warm color comes from the facet ramp. Don't introduce a second warm hue or a gradient that isn't a lit facet.

## Typography

**Display Font:** Geologica (with system-ui, sans-serif), loaded via next/font with the SHRP axis.
**Body Font:** Geologica, same family.

**Character:** One variable family carries the whole voice. Its SHRP (sharpness) axis does the work a second typeface would: headings at SHRP 100 grow faceted, clipped terminals that rhyme with the fox, while reading text at SHRP 0 stays soft and legible.

### Hierarchy
- **Display** (800, clamp 44 to 92px, line-height 0.98, -0.035em, SHRP 100): The hero H1 only. The closing phrase is set in amber.
- **Headline** (750, clamp 34 to 52px, line-height 1.04, -0.03em, SHRP 100): Every section H2.
- **Title** (700, 24px, -0.02em, SHRP 100): Process step names.
- **Title Index** (600, clamp 22 to 30px, line-height 1.2, -0.02em, SHRP 60): Service names in the index rows; a half-sharp middle register between heading and body.
- **Lede** (350, 19px, 17px under 900px, line-height 1.55): The hero lede, in muted slate, max 30em.
- **Body Large** (400, 17px, line-height 1.6 to 1.65): Section intros and the Hapo copy, muted slate, max 24 to 34em.
- **Body** (400, 16px, line-height 1.55, SHRP 0): Default text, service descriptions, step descriptions (max 22em).
- **Label** (600, 14px): Form labels, step numbers (amber, tabular figures), footer column heads; definition-list terms sit at 14px regular in muted slate above a 16px semibold value.
- **Fine** (500, 13px): The service tag and the privacy note. The 12px cursor hint is the smallest text in the system.

### Named Rules
**The Sharpness Ladder Rule.** SHRP 100 for headings and display links, 60 for index names, 0 for anything read as prose. Sharpness rises with size and importance; never sharpen body text.

**The Sentence Case Rule.** Headings, labels and buttons are sentence case at normal tracking. The wordmark (0.18em tracking) is the only letterspaced text.

## Layout

A single centered container (max-width token, with the gutter token at 40px, 20px under 900px) holds every section. Sections are full-bleed bands separated by a single top hairline, with vertical padding from the section token (112px, 80px under 900px). The nav is sticky at the nav-height token (76px, 68px under 900px) and the scroll offset matches it.

Desktop sections are asymmetric two-column grids with a 64px column gap: hero copy and fox (1.05fr / 1fr), services intro and index (0.8fr / 1.6fr), Hapo copy and slab (1.1fr / 1fr), contact copy and form (0.9fr / 1.3fr). The process is a four-column row hanging from one rule; the footer is three columns. Below 900px every grid collapses to one column, the hero puts the fox first (max 360px wide), nav links hide, and the contact form's two-up rows stack below 700px.

Rhythm inside sections is loose and consistent: 18 to 28px between a heading and its paragraph, 40px before a button row, 56px before a proof row or step row, 28px row padding in the services index.

## Elevation & Depth

The system is flat. There are no drop shadows on surfaces; depth comes from tonal stepping (ink to raised ink) and from the fox itself, which is the only object that is lit. Its warm light spill, a blurred radial wash of fox orange at 20% beneath the fox, drifts with the pointer and belongs to the fox, not to the page.

### Shadow Vocabulary
- **Inset focus ring** (`box-shadow: inset 0 0 0 2px #f4f2ee`): Focus on clip-pathed buttons, drawn inside the shape because the clip would cut an outer outline.
- **Field focus ring** (`box-shadow: 0 0 0 1px #fe9d02`): Doubles the amber stroke on a focused field.

### Named Rules
**The Only Light Is The Fox Rule.** Surfaces never glow. Warm light exists only where the fox casts it.

## Shapes

Corners are cut, not rounded: radius is zero everywhere in content. The signature silhouette is a clip-path polygon that removes the top-right and bottom-left corners at equal size, as if two planes were folded away. The cut scales with the object: 9px on small buttons, 12px on buttons and the submit, 24px on the contact fallback slab, 28px on the Hapo slab (20px under 900px).

The second recurring form is the shard: a 16px downward-pointing triangle. It marks each step on the process rule (fox orange) and each services row (unlit slate, turning orange and rotating 180 degrees on row hover). Fox facets are triangles with a 3.5px ink gap and rounded joins, which is where the dark seams in every lit surface come from.

## Components

### Buttons
Confident and tactile: solid fills with a folded silhouette.
- **Shape:** Cut top-right and bottom-left corners (12px cut; 9px on the small size); no radius, no border.
- **Primary:** Fox orange fill, on-fox brown label, 600 weight, 16px, 48px min height. Optional trailing 16px stroke arrow.
- **Hover / Focus:** Fill shifts to amber and the button lifts 2px; the arrow slides 3px right. 250ms on the shared ease. Focus is an inset 2px bone ring. Reduced motion removes the lift and slide.
- **Ghost:** 6% bone fill, bone label, same silhouette; hover raises the fill to 12%. Used as the secondary action beside a primary.
- **Small:** 40px min height, 14px label, used in the nav ("Contact us").

### Index Rows (signature)
The services list replaces cards with a typographic index: a hairline-ruled list where each row holds a shard, a Title Index name (with an optional fine fox-orange tag beneath), and a muted description. Hovering a row lights its shard (orange, rotated 180 degrees) and turns the name amber over 300 to 400ms. The final row may end in an amber text link with an arrow instead of a description. Under 900px the description drops under the name.

### Process Rule (signature)
Steps hang from one continuous 16% hairline, each marked by an orange shard straddling the rule, then an amber two-digit number, a Title, and a muted description.

### Slabs
- **Corner Style:** Cut corners at 24 to 28px.
- **Background:** Raised ink on an ink section (Hapo), or ink on a raised-ink section (contact fallback, form success).
- **Shadow Strategy:** None; see Elevation & Depth.
- **Border:** None.
- **Internal Padding:** 40px (28px 20px on phones); the Hapo slab pads at 12% and holds a static fox.

### Inputs / Fields
- **Style:** Ink fill, 1px field-stroke border, square corners, 48px min height (textarea 150px), 12px 14px padding, 16px text. Labels sit above in 14px semibold; an "optional" suffix in regular muted slate. Selects use a custom 16px chevron in muted slate.
- **Hover:** Border lightens to field-stroke-hover.
- **Focus:** Border turns amber with a 1px amber ring; no outer outline.
- **Error:** Error-coral border; 14px error text below. Form-level errors sit in a 10% fox-orange tint with an underlined amber link.
- **Submit:** Same silhouette, fill and hover as the primary button, at 52px min height.

### Navigation
Sticky bar on 82% ink with a 12px backdrop blur and a bottom hairline. Fox mark plus the letterspaced wordmark (600, 17px, 0.18em) on the left; 15px muted links that brighten to bone on hover (200ms), then the small primary "Contact us" button. Under 900px only the brand and the button remain.

### Faceted Fox (signature)
The fox mark rebuilt as triangular facets with real normals, shaded Lambert-style from a point light through the facet ramp (ambient floor 0.14). In the hero it is interactive: the light follows the pointer with eased smoothing (0.08 per frame) and the warm spill drifts with it. On touch or reduced motion the light is fixed. A 12px quiet-slate hint ("light follows your cursor") appears beneath it only on fine, hover-capable pointers with motion allowed. Elsewhere (Hapo slab) the fox is static.

## Do's and Don'ts

### Do:
- **Do** keep the ground ink and step to raised ink for a contained surface; never lighter.
- **Do** cut corners with the two-corner clip-path, scaling the cut with the object (9, 12, 24, 28px).
- **Do** set headings in Geologica at SHRP 100 and 750 to 800 weight, with tight negative tracking.
- **Do** separate sections and rows with 8% bone hairlines rather than boxes or background changes.
- **Do** put focus rings inside clip-pathed shapes (inset 2px bone), and amber outlines (2px, 3px offset) everywhere else.
- **Do** keep hover motion to 200 to 300ms on the shared ease, and remove transforms under reduced motion.
- **Do** light the fox from the facet ramp only, with its ink gaps intact.

### Don't:
- **Don't** round corners on buttons, fields, slabs or panels; the shape language is cut, not curved.
- **Don't** float a glow blob or gradient behind a headline; the only warm light is the spill cast by the fox.
- **Don't** build rows of equal icon cards; list offerings as hairline index rows with shards.
- **Don't** spend orange or amber on body copy, surfaces or dividers; more than one amber phrase per headline dilutes the emphasis.
- **Don't** add drop shadows to surfaces.
- **Don't** add a second authored animation; the fox is the one moment.
- **Don't** use pure white text; bone is the lightest text color.
