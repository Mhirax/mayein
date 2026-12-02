# MAYEIN website prototype

The website for **MAYEIN (Mentoring Assistance for Youth and Entrepreneurs Initiative)**, a nonprofit based in Ibadan, Nigeria. Plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to view it.

**Adding images? Start with [docs/HOW-TO-ADD-IMAGES.md](docs/HOW-TO-ADD-IMAGES.md).**

## Folders

```
index.html              Home page (must stay here)
pages/
  home/                 Home page images and IMAGES.md
  about/                about.html
  team/                 team.html
  smils/                smils.html
  projects/             projects.html, project.html, projects.js
  shop/                 shop.html
  latest-content/       latest-content.html
  donate/               donate.html
assets/
  css/style.css         Styles for every page
  js/script.js          Carousel, scroll reveals, counters, navigation, forms
  images/               brand, photos (shared), unsorted, unused
docs/
  HOW-TO-ADD-IMAGES.md  Start here
  DESIGN.md             Colours, type and design system
  internal/             Client brief and old screenshots (not in git)
```

Each page folder has an `IMAGES.md` listing what is missing and an `images` folder for photos used only on that page.

The header and footer are copied into every page, so a change to either must be made in all nine HTML files.

## Still outstanding

- 56 empty image slots, listed in the guide above
- Copy, figures, names and prices marked `is-pending` or `TODO(copy)`. Never invent these.
- Donation form endpoint: `DONATION_FORM_ACTION_URL` in `donate.html`
- Links to pages that do not exist yet: `volunteer.html`, `programs.html`, `news.html`
- Links that go nowhere (`#`): Blog, Gallery and Volunteer in the menu and footer
- `#pillars` in the Programs menu works only on pages that have that section

## Animation

All motion runs through a small easing layer at the top of `assets/js/script.js` — an `Ease` object (`inOutCubic`, `outExpo`, `outQuad`…) and a single `animate(duration, easing, onUpdate)` helper built on `requestAnimationFrame`. It drives:

- **Hero carousel** — crossfade with a slow zoom, autoplay, arrows, dots, arrow keys and swipe; pauses on hover and when the tab is hidden
- **Testimonial slider** — one card at a time, dots, autoplay, keyboard and swipe; same controls as the hero at a slower pace
- **Scroll reveals** — `IntersectionObserver`, with per-element stagger via `data-reveal-delay`
- **Impact counters** — ease-out count-up, firing once when scrolled into view; counters marked `data-count-pending` are skipped until a real figure exists
- **Partner marquee** — CSS keyframe scroll; `script.js` duplicates the track so the loop has no seam
- **Smooth scrolling** — eased anchor jumps and back-to-top

`prefers-reduced-motion` disables all of it.

## Design tokens

Colours, radii, shadows and breakpoints come from the project's extracted design system and are defined as custom properties on `:root` in `assets/css/style.css`. Typography is matched to the reference design: Poppins for headings, DM Sans for body text.

Responsive from 390px upward.
