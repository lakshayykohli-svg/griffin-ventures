# Griffin Ventures — Design Plan (v2)

## 1. Concept: "The floor is open."

In Model United Nations, *"The floor is open"* begins debate. This site translates that exact moment—the room, the placard, the draft resolution, and the schedule board—into an editorial web architecture built for two distinct readers:

1. **School Principals & MUN Coordinators** looking for reliable academic governance, verifiable delegate turnout, and a friction-free way to request a campus proposal.
2. **Student Delegates (Grades 7–12 & College)** looking for upcoming dates, committee agendas, award pools, and direct registration.

**Single Memorable Element — The Placard & Name Plate:**
We spend all our visual boldness in one unmistakable MUN motif:
- **Conferences are Placards:** 3:4 portrait cards with an oversized conference code (`TGYS 4`, `GGYF '26`, `GMUN 4.0`, `GDGPV 2`, `DIPS '26`) in `Newsreader Display` at the top, full name and venue in the middle, a crisp `--crimson` base band carrying date and delegate scale, and mono committee tags tucked cleanly below. Clicking raises the placard `14px` and slides open the 560px conference drawer.
- **Secretariat members are Name Plates:** The placard's horizontal sibling inside the Secretariat scroller—portrait above, small role label, large `Newsreader` name.
Everything else across the site remains quiet, editorial, asymmetrical, and fast.

---

## 2. Color Tokens (Sampled + Section 3.2 Spec)

No pure `#000000` or `#FFFFFF` anywhere. `--crimson` (`#BD1225`) was sampled pixel-by-pixel from the supplied `@griffin.ventures` crest (`media_1796549739694_bb469827.jpg` & `media_1796549786320_95dd03b4.jpg`).

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F2EDEA` | Warm light section canvas |
| `--ink` | `#1C1214` | Primary ink on paper |
| `--wine` | `#3B0A15` | Deep dark section canvas (replaces black) |
| `--crimson` | `#BD1225` | Sampled brand crimson: buttons, placard base band, final CTA canvas |
| `--crimson-bright` | `#E3173A` | Hover/fill accent on dark (`--wine`) only |
| `--rose-mist` | `#E6D4D5` | Quiet surfaces & subtle fills on `--paper` |
| `--stone` | `#6B5F62` | Secondary text on `--paper` (5.26:1 AA contrast) |
| `--chalk` | `#F2EDEA` | Primary text on `--wine` and `--crimson` |
| `--chalk-muted` | `#B9A9AC` | Secondary text on `--wine` (7.12:1 AA contrast) |
| `--brass` | `#B8975A` | **Awards & cash prize pools only** |

Rules:
- Never set crimson text on `--wine` (fails contrast). On `--wine`, `--crimson` is a fill only with `--chalk` text.
- Zero gradient decoration washes; the only gradient is a horizontal `--wine` to transparent scrim on the Hero image slot so white/chalk headline type stays legible.
- `--brass` appears strictly beside award/prize amounts (`₹2,63,000`, `Best Delegation`, etc.).

---

## 3. Typography & Type Roles

- **Display & Long-Form Reading:** `Newsreader` (variable font with optical size `opsz` 6–72).
  - Headlines (`--text-display`, `--text-h2`, `--text-h3`) use `font-optical-sizing: auto` at Display tracking (`-0.02em`), line-height `0.95` to `1.05`.
  - Long-form paragraphs (`--text-body: 1.1875rem / 1.6`, max `62ch`) use `Newsreader` Text sizing.
  - Italics are restricted strictly to the **Draft Resolution preamble** and **pull quotes**—never for highlighting single words inside a headline.
- **UI, Nav, Buttons, Forms, Captions:** `Schibsted Grotesk` (`--text-ui: 0.9375rem / 1.4`, `--text-small: 0.8125rem / 1.4`).
- **Numbers (Odometer & Placard Dates):** `Newsreader Display` with fixed `1ch` digit cells (zero reliance on automatic kerning) so animated digit reels never jitter.
- **Monospace (`JetBrains Mono`):** Used **exclusively** for committee codes (`UNSC`, `AIPPM`, `UNCCPCJ`, `UNHRC`) inside compact tags.

Fluid Scale:
```
--text-display: clamp(3.75rem, 10vw, 10rem)   /* Hero display headline */
--text-h2:      clamp(2.25rem, 5vw, 4.5rem)
--text-h3:      clamp(1.5rem, 2.4vw, 2.25rem)
--text-body:    1.1875rem / 1.6
--text-ui:      0.9375rem / 1.4
--text-small:   0.8125rem / 1.4
```

Shape & Elevation:
- Base 8px grid, section vertical padding `clamp(5rem, 10vw, 10rem)`, max content width `1320px`, 12-column asymmetric layout.
- Radius hierarchy: `ImageSlot` / photos `2px`, Placards `6px` top corners only (`rounded-t-[6px]`), form inputs `8px`, buttons and filter chips `9999px`. Everything else `0px`.
- Zero drop shadows, zero glassmorphism, zero backdrop blur overlays. Separation comes strictly from `--paper` / `--rose-mist` / `--wine` tone changes and `1px` rules (`14%` `--ink` or `--chalk`).

---

## 4. Layout Concept & ASCII Wireframes

### Hero (`100svh`, slim full-width bar -> full-bleed ImageSlot + wine scrim)
```
+----------------------------------------------------------------------+
| [Crest] Griffin Ventures   About Conferences Footprint ... [Host / Register] |
|                                                                      |
|  [Full-bleed photo/ImageSlot: "Committee hall in session",           |
|   horizontal wine scrim fading left-to-right]                        |
|                                                                      |
|  (Functional status pill only if open: "Registrations open for TGYS 4") |
|                                                                      |
|  The floor                                                           |
|  is open.                                                            |
|                                                                      |
|  Griffin Ventures runs student-led Model UN conferences for schools  |
|  and colleges across Delhi NCR and Siliguri. Since 2023.             |
|                                                                      |
|  [See conferences]    Bring Griffin to your school (underlined)      |
|                                                       | (1px cue)    |
+----------------------------------------------------------------------+
```

### Metrics (`--wine` canvas, asymmetric 1 dominant + 3 supporting)
```
+------------------------------------+---------------------------------+
| 5,000+                             | 25+                             |
| (huge Newsreader odometer, 2 rows) | conferences run, from school    |
| students have debated in our       | editions to a 1,111-delegate    |
| committees.                        | summit.                         |
|                                    +---------------------------------+
|                                    | 15+                             |
|                                    | partner schools and colleges.   |
+------------------------------------+---------------------------------+
| 2 states: Delhi NCR and West Bengal. Next chapter: Siliguri '26.     |
+----------------------------------------------------------------------+
```

### About & Footprint (`--paper` canvas, sticky left Draft Resolution + right India map & chapters)
```
+---------------------------+------------------------------------------+
| What a school gets        |  [d3-geo Natural Earth India outline]    |
|                           |   Delhi (28.61 N) ~~~quadratic arc~~~>   |
| *Recognizing that a       |   Siliguri (26.73 N)   (~1,120 km)       |
| school MUN is only as     +------------------------------------------+
| good as its Executive     |  Delhi NCR Headquarters                  |
| Board,*                   |  28.6139 N, 77.2090 E — facts...         |
|                           +------------------------------------------+
| 1. Selects and trains...  |  Siliguri, West Bengal                   |
| 2. Writes background...   |  26.7271 N, 88.3953 E — facts...         |
| 3. Handles registration...|                                          |
| 4. Runs the floor...      |  Pan-India roadmap                       |
| 5. Manages awards...      |  Expanding school chapters...            |
| 6. Sends written report...|                                          |
+---------------------------+------------------------------------------+
```

### Conferences (`--paper` canvas, filter chips + 3:4 Placards)
```
[All]  [Upcoming]  [Delhi NCR]  [Siliguri]  [GD Goenka]

+------------------+  +------------------+  +------------------+
|                  |  |                  |  |                  |
|  TGYS 4          |  |  GGYF '26        |  |  GMUN 4.0        |
|                  |  |                  |  |                  |
|  The Griffin     |  |  Griffin Global  |  |  Goenka MUN      |
|  Youth Summit    |  |  Youth Forum     |  |  4th Edition     |
|  New Delhi       |  |  Siliguri, WB    |  |  GD Goenka Group |
+------------------+  +------------------+  +------------------+
| Date • Expected  |  | Date • Expected  |  | Date • Expected  | <- crimson base band
+------------------+  +------------------+  +------------------+
[AIPPM] [UNSC] [IP]   [UNGA] [UNHRC]        [UNSC] [LOK SABHA]
```

---

## 5. Step B — Review Against Section 5 ("Defaults to Avoid")

Checked every detail of this plan against Section 5:

1. **Floating glass pill navbar & backdrop blur -> Removed.**
   - *Changed:* Replaced the floating frosted glass pill navbar with a slim full-width header (transparent over Hero, solid `--paper` once scrolled, hides on scroll down and reveals on scroll up). *Why:* Eliminates SaaS-template glassmorphism and backdrop blur across the layout.
2. **All-caps mono eyebrows & "GV-01 / REACH" prefixes -> Removed.**
   - *Changed:* Stripped tracked ALL-CAPS eyebrow labels above section headings and removed synthetic codes like `GV-01` and `28.6°N -> 26.7°N` metric decorations. *Why:* Section 5 reserves monospace strictly for actual MUN committee codes (`UNSC`, `AIPPM`, `UNCCPCJ`).
3. **Middle-dot joined meta strings & arrow glyphs on buttons -> Removed.**
   - *Changed:* Removed `A • B • C` breadcrumb chains and removed `ArrowRight` / `ArrowUpRight` glyphs from nav, hero, and CTA pills (primary buttons rely on directional `--wine` liquid fill; secondary buttons use a 1px underline thickening on hover). *Why:* Avoids generic template button iconography and decorative metadata soup.
4. **Italic word highlighting inside headlines & "Short. Parallel." repetition -> Removed.**
   - *Changed:* Replaced *"Where Youth Take the Floor. Where Leaders Are Forged."* and italic split words with plain, active sentence-case headings (*"The floor is open."*, *"What a school gets"*, *"Bring Griffin to your school."*). Italics remain only in the Draft Resolution preamble and Founder pull quote. *Why:* Honors authentic newspaper/UN-resolution editorial restraint.
5. **Identical rounded shadow bento cards & radial cursor spotlights -> Removed.**
   - *Changed:* Replaced dark shadowed bento cards with hairline `14% chalk` asymmetric splits in Metrics (`--wine`), `6px` top-corner 3:4 **Placards** in Conferences, and clean `NamePlate` horizontal cards in Secretariat—zero box shadows and zero glow/grain overlays. *Why:* Keeps the placard as the single memorable centerpiece.
6. **Decorative SVG illustrations standing in for photos -> Replaced with `ImageSlot`.**
   - *Changed:* Because `"don't use real photos for now"`, removed all prototype decorative `public/images/*.svg` stand-ins and replaced them with `ImageSlot` rendering a crisp flat `--wine` surface (`2px` radius) and an honest one-line shot caption (`"Opening ceremony, wide shot from the back of the hall"`). *Why:* Never pretend decorative SVGs are photography; makes missing photography obvious and ready to swap when real assets land in `/public/assets/photos/`.
