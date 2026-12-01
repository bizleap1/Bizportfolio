# ANTIGRAVITY BUILD PROMPT — Bizleap Portfolio → Single-Page React + WebGL Website

Paste everything below into Antigravity as one instruction block.

---

## 0. MISSION

Convert the attached 40-page Bizleap portfolio PDF (screenshots provided, page-01.jpg → page-40.jpg) into a **single-page, scroll-driven React website** that is **visually identical** to the PDF — same layout, same theme, same colors, same typography, same decorative motifs, same photos/content. Do NOT redesign, restyle, simplify, or "improve" the look. The only thing you are allowed to add on top of the PDF's existing design is **smooth scroll-based motion/animation** (reveals, parallax, a subtle animated WebGL background) and basic responsive behavior for mobile. Everything else — colors, fonts, spacing logic, card shapes, icon style, photo crops, text copy — must be copied as-is from the screenshots.

Reference images: `page-01.jpg` through `page-40.jpg` (one file per PDF page, in order). Study every image before writing any code.

---

## 1. TECH STACK

- **React 18 + Vite**
- **Three.js via React Three Fiber (`@react-three/fiber`) + `@react-three/drei`** — used ONLY for a subtle full-screen WebGL background layer (animated grain/noise + soft floating gradient blobs), sitting behind all HTML content via a fixed-position `<Canvas>`.
- **GSAP + ScrollTrigger** (or Framer Motion if preferred) for scroll-triggered section reveals, staggered card/grid animations, and parallax on images.
- **Lenis** (`@studio-freight/lenis`) for buttery smooth-scroll.
- Plain CSS Modules or Tailwind — whichever is faster to hand-tune to pixel-match the screenshots. Tailwind is fine as long as custom colors/fonts are configured to match exactly.
- No CMS, no backend — static single-page site, content hardcoded from the PDF.

---

## 2. GLOBAL DESIGN SYSTEM (extract exactly from screenshots)

**Background:** Near-black (`#0A0A0A` / `#0D0D0D`) with a visible **film-grain/noise texture** across the entire page. Recreate this with a WebGL shader (fbm/perlin noise, very subtle animated grain, low opacity, slowly drifting) rather than a static PNG — this is the "WebGL" part of the brief and should sit behind every section.

**Primary accent — Yellow:** A bright lemon-yellow (`#F2E206`-ish / sample exact hex from page-01, page-05, page-12 headings) used for all section headings, underlines, borders on cards, icons, the logo mark.

**Secondary accents:**
- Hot pink/magenta and orange — used only in the small decorative **zigzag/wave motif** that appears in the top-right and bottom-left corner of almost every slide (see page-11, page-13, etc.). Recreate this exact two-line zigzag squiggle icon and pin it to the top-right and bottom-left of every full-bleed section.
- Red — used for underline accents beneath sub-headings on case-study slides (e.g. "Tuli the grand-Brand launch", page-13) and for the "Case Studies" divider's magnifying-glass icon (page-12).

**Text:** White for body copy, bold white/yellow mixed for headlines. Headline font is a chunky rounded sans-serif (treat as similar to "Poppins ExtraBold" / "Baloo 2" — rounded terminals, heavy weight). Body font is a clean geometric sans (similar to "Poppins" / "Inter").

**Motifs to reproduce faithfully:**
- Yellow dashed, hand-drawn-looking curved connector lines/arrows (used to link team photos to name labels on page-02, to connect branch cities on page-03, to connect stat numbers on page-04, and as decorative arrows on page-24/25/27).
- Rounded-rectangle yellow-bordered cards (Services cards page-05, Photoshoot image frames page-26/27, Celebrity grid page-24).
- The Bizleap logo: black square icon with an ascending bar-chart/arrow mark + "BIZLEAP" wordmark (black text, yellow accent) + tagline "LEAP BEYOND LIMITS". Appears top-left on most slides.
- Orange/yellow soft radial-gradient glow blobs (cover page, bottom-left) — recreate as a soft WebGL/CSS blurred gradient shape, subtly animated (slow drift/pulse).

---

## 3. SITE STRUCTURE — map 40 PDF pages into ONE scrolling page

Because 40 slides would be too repetitive as a literal 1:1 scroll, group them into these sections **in this order**, each a full-viewport-height (or auto-height) `<section>`. Within sections that had multiple near-identical template slides in the PDF (e.g. the 4 "Curated Brand Partnerships" category pages, the 8 case-study pages, the 2 "Website & Application" pages), implement them as a **horizontal-scroll/draggable carousel or tabbed switcher** inside that one section, rather than stacking near-duplicate full sections — this keeps the one-page promise while still "using everything from the PDF."

1. **Hero / Cover** (from page-01)
   Full-bleed black grain background. Large 3D-shadow "Portfolio" headline with yellow asterisk accent. Tagline "Let's make your socials sell for you" (yellow word "socials"). Bizleap logo top-left, "2026" top-right. Orange/yellow radial gradient blob bottom-left overlapping contact details (phone numbers + email) in the bottom corners. Animate: headline letters fade/slide up on load, grain shader animates continuously, gradient blob slowly pulses.

2. **About Us** (page-02)
   Yellow "About Us" heading, paragraph with inline yellow-highlighted keywords ("Bizleap", "Digital Marketing Agency"), two circular staff photos (Akshat Soni/CEO, Kaushal Banginwar/CTO) each connected by a yellow dashed curved arrow to a name+title label. Animate: photos scale/fade in, dashed arrows draw themselves in (SVG stroke-dashoffset animation) on scroll-into-view.

3. **Our Branches** (page-03)
   3-way split image (Nagpur night render, Pune aerial day, Mumbai night skyline) each with a yellow map-pin + city label, joined by one long yellow dashed curved line under all three. Animate: images reveal with a clip-path wipe left-to-right on scroll, the connecting dashed line draws across.

4. **Stats** (page-04)
   "About — Empowering Brands Inspiring Entrepreneurs" heading (red hand-drawn circle/underline on "Brands"). Three big stat callouts joined by a dashed white sine-wave line: Clients Served 150+, Ads Spend 10 million+, Students Mentored 10k+. Animate: numbers count up from 0 on scroll-into-view; the dashed sine line draws progressively.

5. **Our Services** (page-05)
   5 yellow-bordered rounded-rectangle cards in a row (middle "Social-Media Marketing" card taller/emphasized): Website Development, Media Productions, Social-Media Marketing, Event Management, Performance Marketing. Each card: bold heading, yellow underline, 3–4 line description, white line-art icon at bottom. Animate: cards stagger up on scroll, subtle hover-lift (translateY + yellow glow) on desktop; the middle card can have a slow idle float.

6. **Curated Brand Partnerships** (pages-06→10)
   Build as one section with a **category tab switcher** (Food & Beverages / Education & Technology / Fitness & Health / Fashion, Cosmetics & Jewellery / Corporate & Industries). Each tab reveals a 2-row × 4-column grid of brand logos + city/name captions, exactly as laid out in the screenshots (use the logo crops from the page images). Animate: grid tiles fade/scale in with stagger when a tab is selected; active tab underline slides.

7. **Social-Media Marketing deep-dive** (page-11)
   Heading "Social-Media Marketing", bullet list (Build/grow/engage audience; Platforms: Instagram, Facebook, LinkedIn, X, YouTube; Services: Strategy, Content Creation, Ads, Community Management; Focus: Awareness, Leads, Conversions; Approach: Data insights + Creative storytelling) beside two phone mockups showing real Instagram grids (Lord of the Drinks, Tunwal e-Motors). Animate: bullets stagger in from the left, phones float in from the right with slight parallax on scroll.

8. **Case Studies** (pages-12→20) — carousel/slider section
   Open with the divider slide treatment from page-12 ("Case Studies" yellow title + red magnifying-glass-with-graph icon + dot pagination) as the section's intro, then an auto-playable or swipeable card carousel containing each case study exactly as designed: Tuli-The Grand (brand launch, gold circular logo, food photos in rounded-top frames), Hotel Anantara (New Year party, dark building photo background), Rasoi Express (food delivery app, orange branding, multiple phone screens), Convin.ai (testimonial video case), Solar Ark (website revamp, solar panel photography), Lord of the Drinks (brand revival, moody bar interior), New India Export (brand set-up), Meher Infrastructure (digital). Keep each card's own accent-logo color and layout (circular yellow-ringed logo left, yellow title block, right-aligned description with red underline) identical to the screenshots. Animate: horizontal drag/swipe carousel, cards scale slightly + brighten when centered, dim/scale down when off to the side.

9. **Our Team** (page-21)
   Grid of 12 circular headshots over 2 rows, yellow name + white title under each (Akshat Soni/CEO, Kaushal Banginwar/CTO, Sarang Thakre/COO, Samir Thumbe/CFO, Antara Vibhandik/Senior Designer, Ashi Jain/General Manager, Neil Vyas/Content Manager, Kalyani Banginwar/UI UX Designer, Kartik Pillai/SEO Expert, Ebin Edison/AD Expert, Prakriti Jain/HR, Lakshay Sharma/Business Analyst). Animate: grid tiles stagger-fade with a slight rotate-in on scroll.

10. **Our Insights** (page-22)
    "Our Insights" heading + bullet list of result claims next to two Instagram-analytics style dashboard mockups (Accounts Reached donut chart 163,580; Views dashboard 511,717 with content-type breakdown). Animate: donut chart ring draws itself (stroke animation) on scroll-into-view; bar/segment widths animate from 0.

11. **Our Collaborations & More Team / Celebrity Partnerships** (pages-23→24)
    Left: 2×2 photo grid of influencer collab screenshots with follower-count overlays; right: bullet list (Influencers 50+ options, Face for Commercials, UGC Invite and AI Videos, Target Newspapers) with yellow dashed arrow pointing at the list. Then a second block, "Unlock Celebrity Partnerships", with its own 2×2 celebrity headshot grid and a bullet list (Film & TV Stars, Musicians & Artists, Social Media Influencers, Sports Icons, Industry Leaders). Animate: photo grids reveal with stagger; dashed arrow draws in.

12. **Print & Out-door Media** (page-25)
    Bulleted feature list (Stand Out Everywhere, Tangible Impact, Strategic Reach, Brand That Sticks) beside a 3D-angled billboard mockup photo (Coca-Cola x Marvel example) with a yellow dashed arrow pointing at it. Animate: billboard image tilts in with a 3D perspective transform on scroll; list items stagger.

13. **Photoshoot & Production Portfolio** (pages-26→28)
    Masonry/collage gallery combining: the jewelry photoshoot grid (rings/chains on hands, varied frame sizes with yellow corner-brackets), the restaurant ambience/food photography collage, and the fitness/gym photoshoot collage. Present as one scroll-snapping horizontal gallery or a Pinterest-style masonry grid. Animate: images reveal with scale+fade stagger; optional subtle Ken-Burns slow zoom on hover.

14. **Website & Application Portfolio** (pages-29→30)
    Grid of browser-frame mockups (Anantara Hotel, Best Resort in Konkan, Kuber Groups, The Tiger Brand, Central India Trade Links, Jain Brokers, Jain Group, SSIT, SolarArk, a hotel site, Nilkantha Chemical Industries, Universal Education) each in a simple browser-chrome frame with the site name below. Animate: frames tilt in 3D (perspective rotateX) and settle flat on scroll, staggered.

15. **Performance Marketing** (page-31)
    Bulleted list (Real estate, Lead gen for EV company, 1000+ entries for New Year party through ads, Table booking campaigns, Admission campaigns) beside the white line-art illustration of a person with a megaphone in front of an upward-trending analytics screen. Animate: bar-chart lines in the illustration grow upward on scroll-into-view; bullets stagger.

16. **Design & Branding Showcase** (pages-32→38)
    Intro with the "Our Designs & More's" divider treatment (page-32 illustration). Then a gallery of complete brand-identity case studies, each as its own card/slide within a switcher: **Masato** (Japanese restaurant — navy/red palette swatches with Japanese color names, logo construction diagram, Instagram post mockups, red torii-gate motif), **Padharo Sa** (Rajasthani restaurant — gold/maroon palette, angled app-UI screenshots, type specimens, "Dal Bati"/"Kalakand" menu cards), **N.Y Postcards** (vintage sepia-toned postcard archive website mockup), and the **Coca-Cola "Crafted Seltzers" storefront window-poster mockup**. Keep each brand's own distinct palette exactly as shown — do not force them into the Bizleap yellow/black theme; they are shown as embedded "framed" case-study examples. Animate: switcher fade/slide transitions; color swatches pop in with a stagger; angled UI mockups parallax slightly on scroll.

17. **Closing / Contact (Footer)** (pages-39→40)
    Recreate the "Thank You…" closing slide treatment: large yellow headline, simple waving line-icon figure, social links row ("For More: Instagram bizleap.in · LinkedIn BIZLEAP"). Include the Hindi "धन्यवाद" variant as a secondary small toggle/easter-egg or simply as the final animated state the headline morphs into (e.g., text cross-fades from "Thank You.." to "धन्यवाद" in a slow loop) over the grid-pattern black background from page-40. Add real contact CTA buttons (phone/email reused from the hero) plus Instagram/LinkedIn icon links. Animate: waving figure has a subtle idle loop animation (CSS keyframe rotate); headline cross-fade on a timer or on scroll pin.

---

## 4. ANIMATION / WEBGL SPEC (the only allowed addition)

- **Lenis** smooth scroll wrapping the whole app.
- **Persistent WebGL background** (`@react-three/fiber` `<Canvas>` fixed behind everything, `pointer-events: none`): one shader plane with animated film-grain noise (very subtle, matches the PDF's grainy black texture) plus 2–3 soft blurred gradient-blob meshes (yellow/orange/pink, very low opacity) that drift slowly and react gently to scroll position (parallax offset) and optionally to mouse position.
- **GSAP ScrollTrigger** on every section: fade+translateY reveal for text blocks, stagger reveal for grids/card rows, scrub-linked parallax for background photos (branches, hotel, billboard, food collages), draw-on animations for the dashed connector lines and donut-chart/stat counters described above.
- **Section-to-section snap** is optional — prefer free smooth scroll with reveal triggers over hard snapping, since the PDF reads as flowing content, not slides.
- Respect `prefers-reduced-motion`: disable parallax/shader motion and fall back to simple fades.
- Keep animations subtle/premium — nothing that fights the dense grid layouts (e.g., don't over-rotate logo grids).

---

## 5. RESPONSIVE BEHAVIOR

- Desktop-first (the PDF is a 16:9 deck), but stack all multi-column layouts (text+image, bullet+phone-mockups, card grids) into single columns on mobile (<768px), preserving section order and all decorative motifs (shrink the zigzag/dashed-arrow motifs proportionally rather than removing them).
- Brand-logo grids (section 6) collapse from 4 columns to 2 columns on mobile.
- Carousels (case studies, design showcase) become swipeable on touch.

---

## 6. ASSETS

- Use the provided `page-01.jpg … page-40.jpg` screenshots as the direct visual reference for every layout, color, and piece of copy.
- Crop logos, team photos, phone-mockup screenshots, and product photos out of the relevant page images as individual asset files (e.g. via a quick script or manually) rather than embedding whole slide screenshots as section backgrounds — the goal is a real coded layout that matches the slide, not an image of the slide.
- Recreate the Bizleap logo mark and the yellow zigzag/wave corner motif as clean SVGs (trace them from page-01/page-11) so they stay crisp at every size and can be animated.

---

## 7. DELIVERABLE

A single deployable React app (`npm run build` → static `dist/`) implementing the above as one continuously scrolling page at `/`, pixel-faithful to the PDF's look and content, enhanced only with the smooth-scroll/WebGL/animation layer described in Section 4.
