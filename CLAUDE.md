# Histotripsy Enterprises website

Marketing site for Histotripsy Enterprises. Helps hospitals, ASCs and healthcare
organizations access the Edison System, and helps patients find Hope Centers.

## Stack
- Astro (static output) + Tailwind CSS
- GSAP for scroll and entrance animations
- Swiper for carousels and sliders
- React only for the Hope Center map (Google Maps JS API)
- Blog articles in Markdown (Astro content collection)
- Forms: Web3Forms (free service), key from PUBLIC_WEB3FORMS_KEY
- Hosting: GitHub Pages via GitHub Actions

## Source of truth
- FINAL DESIGN (source of truth): Figma file
  https://www.figma.com/design/v0df2Err7PjsMzuhz2SjN2/Histotripsy?node-id=0-1
- Read it with the Figma MCP (get_design_context, get_variable_defs, get_screenshot).
- Match spacing, type sizes, colors, radius and copy exactly as in Figma.
- If the code and Figma are different, Figma wins. Always.
- `_original-html/` is only a code starting point (old prototype). Do not edit it,
  and do not copy anything from it that does not match Figma.
- If something is missing in Figma (a state, a mobile view), ask before inventing it.

## Project structure
- `src/styles/global.css` : design tokens (colors, fonts, spacing, radius)
- `src/layouts/BaseLayout.astro` : html head, header, footer, scripts
- `src/components/nav/` : Header (with Partners and Resources dropdowns), Footer, mobile menu
- `src/components/ui/` : Button, Card, Tag, Accordion
- `src/components/sections/` : Hero, FAQ, CTA, Carousel, Testimonials, etc.
- `src/components/map/CenterFinder.tsx` : Hope Center finder
- `src/content/blog/` : one .md file per article
- `src/pages/` : one .astro file per page
- `public/images/`, `public/data/centers.json`

## Coding rules
- Use tokens from global.css / Tailwind config. Never hardcode colors or font sizes.
- Reuse existing components before creating new ones.
- Header, footer and nav live in ONE place only.
- Mobile first. Check 375, 768, 1280 and 1440 px. No horizontal scroll.
- Accessible: semantic HTML, alt text, keyboard support for menus, accordions and
  carousels, WCAG AA contrast, visible focus states.
- Animations are subtle and respect `prefers-reduced-motion`.
- No images or videos loaded from wixstatic.com. All assets live in `public/`
  or on an external video host (hero video).
- Google Maps API key comes from an env variable (`PUBLIC_GOOGLE_MAPS_KEY`),
  never hardcoded.

## Content rules (very important)
- Always write "Edison System". Never "Edison® Histotripsy System".
- No trademark or copyright symbols in the copy.
- Never invent medical claims, clinical results, prices, fees, percentages,
  dates, partner names or center locations.
- Partnership models: no pricing. Use "low-risk", never "risk free".
- Say HistoSonics "developed" the Edison System. Do not call them "our partner"
  or imply a legal relationship.
- The Deployment Timeline page is removed. Links that pointed there go to the
  Hope Centers page.
- Contact email: contact@histotripsyenterprises.com
- Mark anything that needs client approval with a `TODO(client):` comment.

## Workflow
- Small changes, one section at a time.
- After each working section, suggest a git commit message.
- Run `npm run build` before saying a task is done, and fix any errors.
