---
name: Andy Yeung Portfolio
description: A split-flap departures board for a full-stack engineer's work.
colors:
  flap-black: "#0b0b0d"
  cell-top: "#1c1c20"
  cell-bottom: "#151518"
  hinge-black: "#050506"
  bezel-steel: "#8e9398"
  rail-steel: "#b4b8bc"
  steel-700: "#2a2d31"
  steel-500: "#5b5e63"
  steel-300: "#a7aaaf"
  painted-letter: "#f2f2ee"
  prose-white: "#dcddd8"
  departed-gray: "#8e9196"
  lamp-amber: "#ffb000"
  lamp-amber-hover: "#ffc23d"
  amber-ink: "#1a1200"
typography:
  display:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 1
  headline:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.08em"
  title:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.06em"
  row:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.25rem, 2.1vw, 1.875rem)"
    fontWeight: 500
    lineHeight: 1
  data:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  label:
    fontFamily: "Antonio Variable, Arial Narrow, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    letterSpacing: "0.18em"
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  body-long:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  cell: "2px"
  tile: "3px"
  lamp: "50%"
spacing:
  frame: "clamp(8px, 1.4vw, 20px)"
  gutter: "clamp(16px, 3vw, 40px)"
  rail: "12px"
  section-y: "clamp(24px, 3vw, 40px)"
  target: "44px"
components:
  button:
    backgroundColor: "{colors.cell-top}"
    textColor: "{colors.painted-letter}"
    typography: "{typography.data}"
    rounded: "{rounded.cell}"
    padding: "0.55em 1em"
    height: "44px"
  button-amber:
    backgroundColor: "{colors.cell-top}"
    textColor: "{colors.lamp-amber}"
    rounded: "{rounded.cell}"
    padding: "0.55em 1em"
    height: "44px"
  button-amber-hover:
    backgroundColor: "{colors.lamp-amber}"
    textColor: "{colors.amber-ink}"
  button-solid:
    backgroundColor: "{colors.lamp-amber}"
    textColor: "{colors.amber-ink}"
    rounded: "{rounded.cell}"
    padding: "0.55em 1em"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.lamp-amber-hover}"
    textColor: "{colors.amber-ink}"
  panel:
    backgroundColor: "{colors.flap-black}"
    textColor: "{colors.painted-letter}"
    padding: "{spacing.section-y} {spacing.gutter}"
  rail:
    backgroundColor: "{colors.rail-steel}"
    height: "{spacing.rail}"
  lamp:
    backgroundColor: "{colors.steel-700}"
    rounded: "{rounded.lamp}"
    size: "10px"
  lamp-lit:
    backgroundColor: "{colors.lamp-amber}"
    rounded: "{rounded.lamp}"
    size: "10px"
  flap-cell:
    backgroundColor: "{colors.cell-top}"
    textColor: "{colors.painted-letter}"
    rounded: "{rounded.cell}"
  flap-tile:
    backgroundColor: "{colors.cell-top}"
    textColor: "{colors.painted-letter}"
    typography: "{typography.display}"
    rounded: "{rounded.tile}"
  nav-link:
    textColor: "{colors.steel-300}"
    height: "44px"
  nav-link-active:
    textColor: "{colors.painted-letter}"
---

# Design System: Andy Yeung Portfolio

## Overview

**Creative North Star: "The Concourse Departures Board"**

The whole site is one mechanical departures board. Matte flap-black panels are mounted in a flat brushed-steel bezel and divided by lighter steel rails. Painted white condensed capitals sit in split cells, and each cell has a hairline hinge across its middle. Every project is a row with a destination, a via, a type and a status, so a visitor can scan the work in one look. Amber is the board's only signal colour, used for the lamps that mark live rows and for live status text. Rows that have departed fall back to dim gray.

Density is high but ordered. The board is a ruled table, with no card grid and no floating tiles. The board face is for names and data. Running sentences use a separate humanist reading face, so long-form prose never has to be read in condensed capitals. Motion belongs to the machine: one flap cascade resolves the name and the rows on first load, and each route change re-flips the page title. With reduced motion, text lands at once.

**Key Characteristics:**
- Flat steel frame (bezel and rails) around matte black panels, with no gradient bevels.
- Split-flap cells: a hard 50% two-tone split plus a 1px hinge line, never a soft gradient.
- One accent: amber lamps and amber status text for live and focused things.
- Departed or secondary rows use dim gray, never red.
- Condensed uppercase board face for data and a humanist reading face for prose.
- Focus is the loudest state on the page.

## Colors

The board is a near-black field framed in neutral steel, with one warm amber signal and nothing else.

### Primary
- **Lamp Amber** (lamp-amber): Lit row lamps, BOARDING / ON TIME status text, the "open to roles" line, outlined GitHub and LinkedIn buttons, the active-nav underline, the focus outline, text selection, and the current line in a route diagram. Text on an amber fill is always Amber Ink. Lamp Amber Hover is used only as the hover fill of the solid button.

### Neutral
- **Flap Black** (flap-black): Every panel surface. It is also the page's theme-color.
- **Cell Top / Cell Bottom** (cell-top, cell-bottom): The two halves of each flap cell and of every button face, split at a hard 50% stop.
- **Hinge Black** (hinge-black): The hairline split across every cell.
- **Bezel Steel** (bezel-steel): The body background, which is the frame the board is mounted in.
- **Rail Steel** (rail-steel): The 12px rails between board sections, edged top and bottom with 1px pure black.
- **Steel 700** (steel-700): Unlit lamps, table and list rules, and meta-grid dividers.
- **Steel 500** (steel-500): Default button borders, the route-line track, row hover frames and link underlines.
- **Steel 300** (steel-300): Board labels, via and type columns, the city line and inactive nav.
- **Painted Letter** (painted-letter): Flap glyphs, headings and primary text.
- **Prose White** (prose-white): Long-form paragraphs. It is a step softer than the letters.
- **Departed Gray** (departed-gray): Departed archive rows, rowgroup labels, past route lines and footer base text.

### Named Rules
**The One Signal Rule.** Amber is the only hue on the board. It marks only things that are live, current, actionable or focused. It is never used as decoration.

**The No-Red Rule.** Never set a cancel or alert red as text on flap black, because it fails contrast. A departed or inactive state is Departed Gray.

**The Lit-Unless-Departed Rule.** Every row that has not departed carries a lit lamp. Departed rows keep an unlit Steel 700 lamp, which lights only on hover or focus.

## Typography

**Display Font:** Antonio Variable (with Arial Narrow fallback), self-hosted via @fontsource-variable
**Body Font:** Atkinson Hyperlegible Next Variable (with system-ui fallback), self-hosted via @fontsource-variable

**Character:** Antonio is the painted board lettering: tall, condensed and uppercase, tracked out for data. Atkinson Hyperlegible Next carries every sentence, giving the board's terseness a calm, highly legible reading voice. Numerals are tabular throughout.

### Hierarchy
- **Display** (600, clamp 2.75rem to 6rem, 1): The name and page titles, set as split-flap tiles. On phones the name scales to fit one line of tiles.
- **Headline** (600, clamp 1.75rem to 2.5rem, 0.08em, uppercase): Section titles on the board, such as Departures, Profile and Connections.
- **Title** (600, clamp 1.5rem to 2rem, 0.06em, uppercase): Job title, route-diagram heading, prose h2 and the next-departure title.
- **Row** (500, clamp 1.25rem to 1.875rem): Row destinations, set as flap cells. Departed rows step down to clamp 1.125rem to 1.5rem.
- **Data** (500, 1.125rem, 0.14em to 0.18em, uppercase): Via, type, status, city and the status line.
- **Label** (500, 0.9375rem, 0.18em, uppercase, Steel 300): Column headers, rowgroup headers, definition terms and contact field names.
- **Body** (400, 1rem, 1.55): Default text.
- **Body Long** (400, 1.1875rem, 1.7, Prose White, 62 to 68ch): Case-study prose and summaries.

### Named Rules
**The Board Glyph Rule.** Flap text uses only letters, digits, space, `&`, `.` and `-`. The board face has no arrows, so write "TO" (for example, "SSR TO SPA MIGRATION"). A unit test (src/app/data/data.spec.ts) enforces this.

**The Two Voices Rule.** Condensed capitals are for names, labels and data. Sentences are always set in the reading face, never in the board face.

## Layout

A single framed column is capped at 1600px and inset from the steel by a fluid frame (clamp 8px to 20px). Panels stack vertically and are separated by 12px rails, with no gaps between them. Inside each panel, content sits on a fluid gutter (clamp 16px to 40px), with vertical padding of roughly clamp 24px to 40px.

The home hero is a two-column grid: the flap-tile name and summary sit on the left, and a 260 to 360px info column sits on the right. It stacks below 860px. The departures board is a real table. It drops the Type column below 1080px. Below 720px it hides the header row and the Via column, and moves the via onto a sub-line under the destination. Status stacks above its arrow. The profile and connections lists use a label column beside a value column, and these stack on narrow screens. Every interactive target is at least 44px tall.

## Elevation & Depth

Depth comes from material, not from lift. Panels carry a faint top inner highlight and a short mounting shadow, so they read as boards set into the steel. Large flap tiles add a small cast shadow under each cell. There are no hover lifts, no glows and no layered floating surfaces.

### Shadow Vocabulary
- **Panel mount** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.05), 0 3px 10px rgb(0 0 0 / 0.45)`): Every board panel.
- **Tile cell** (`box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.06), 0 2px 3px rgb(0 0 0 / 0.6)`): Large header flap tiles only.
- **Row frame** (`box-shadow: inset 0 0 0 1px` Steel 500 on hover; `inset 0 0 0 3px` Lamp Amber on focus): State frames drawn inside the row.

### Named Rules
**The Flat Steel Rule.** The bezel and rails are flat colour with 1px black edges. Don't use gradient bevels or a metallic sheen.

## Shapes

The geometry is near-square. Flap cells and buttons use 2px corners, and large header tiles use 3px. The only circles are the 10px lamps and the route-diagram stops. Rules are 1px or 2px Steel 700 lines. The route diagram is a 2px track with 16px ringed stops, which turns vertical on phones. Icons are a 24px single-stroke set (1.75 stroke, square caps, miter joins), limited to arrow-right, arrow-left, external and download.

## Components

### Buttons
Buttons look like flap cells: confident, mechanical and uppercase.
- **Shape:** Near-square (2px), 44px minimum height, board face tracked at 0.16em.
- **Default:** A split-cell face with a Steel 500 border. On hover the border turns Painted Letter.
- **Amber (outlined):** Amber text and border on the split face. On hover it fills with amber and the text turns Amber Ink. Used for the outbound GitHub and LinkedIn links and the "back to the board" action.
- **Solid:** An amber fill with Amber Ink text, and a lighter amber on hover. Used for the primary download and for the skip link.
- **Focus:** The global 3px amber outline at a 3px offset.

### Departures Row
This is the signature component. Each row has a lamp, a flap-cell destination, then via, type and a flap-cell status with an icon. The whole row is the link target. Hover adds a faint background and a 1px Steel 500 inset frame, and lights the lamp. Focus draws a 3px inset amber frame and lights the lamp, which makes it the loudest state on the page. Departed rows are dim gray and slightly smaller, and their destination returns to Painted Letter on hover or focus.

### Split-Flap Text
Each character sits in its own cell, with words kept intact so lines wrap only between words. Screen readers get the real text once, and the cells are aria-hidden. There are two variants: **tile** (heavier, 600 weight, 3px corners, cast shadow, 2px hinge) for the name and page titles, and **row** (quieter cells, 0.7-opacity hinge) for table text. The cascade cycles A to Z and 0 to 9 every 45ms. Each character settles about 26ms after the previous one, plus a random 140 to 400ms, and the text always lands by a hard deadline. With reduced motion it renders instantly.

### Lamp
This is a 10px circle with a 1px black edge. It is Steel 700 when unlit and Lamp Amber when lit, with a 160ms transition. It sits beside live rows and the status line.

### Panels and Rails
Panels are the only containers: Flap Black, a 1px black border and the panel-mount shadow. Rails are 12px Rail Steel bars between panels. Don't use cards.

### Navigation
A top strip panel holds the AY brand tiles (two flap cells) and the name. Nav links are tracked board-face capitals in Steel 300 that turn Painted Letter on hover. The active link is Painted Letter with a 2px amber underline. The outbound links are amber-outlined buttons. Below 720px the brand name is hidden and the nav spans the full width.

### Route Card and Route Line (case study)
The head shows a flap-tile title and a meta grid of cells separated by 2px Steel 700 gaps, with an amber status cell. The route diagram shows a dim past line and an amber current line, with stops on a track.

## Do's and Don'ts

### Do:
- **Do** mount every section as a Flap Black panel and separate panels with 12px flat Rail Steel rails edged in 1px black.
- **Do** build cell surfaces (flap cells, buttons, brand tiles) as a hard 50% Cell Top / Cell Bottom split with a Hinge Black hairline.
- **Do** light the lamp on every row that has not departed, and make focus a 3px inset amber frame plus a lit lamp.
- **Do** use Departed Gray (#8e9196) for departed and secondary states.
- **Do** keep flap text to letters, digits, space, & . and -, and write "TO" instead of an arrow.
- **Do** set sentences in Atkinson Hyperlegible Next at 62 to 68ch, in Prose White.
- **Do** honour reduced motion: flap text lands instantly, and view transitions and transitions are switched off.

### Don't:
- **Don't** use cards, a card grid, or a hero-plus-cards layout. Work is listed as board rows.
- **Don't** use decorative gradients, glow or gradient bevels on the steel. The split cell's hard stop is the material, not a gradient.
- **Don't** set a red cancel colour as text on flap black, because it fails contrast.
- **Don't** introduce a second accent hue alongside amber.
- **Don't** put arrows or other unsupported glyphs into flap text.
- **Don't** stack a small label above a heading as a kicker. Board labels name table columns and fields only.
