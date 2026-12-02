# Home: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `index.html (in the main project folder)`
- **Empty slots:** 8
- **Photos come from Google Drive folder:** `10_Sponsors_Partners`

**Important:** `index.html` is in the main folder, so its image paths start with `pages/home/images/`, not `images/`. Save the logos in `pages/home/images/`.

## Partner logos

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | home-01 | A partner or donor logo | `images/partner-logo-1.png` | 500 px wide, transparent PNG |
| [ ] | home-02 | A partner or donor logo | `images/partner-logo-2.png` | 500 px wide, transparent PNG |
| [ ] | home-03 | A partner or donor logo | `images/partner-logo-3.png` | 500 px wide, transparent PNG |
| [ ] | home-04 | A partner or donor logo | `images/partner-logo-4.png` | 500 px wide, transparent PNG |
| [ ] | home-05 | A partner or donor logo | `images/partner-logo-5.png` | 500 px wide, transparent PNG |
| [ ] | home-06 | A partner or donor logo | `images/partner-logo-6.png` | 500 px wide, transparent PNG |
| [ ] | home-07 | A partner or donor logo | `images/partner-logo-7.png` | 500 px wide, transparent PNG |
| [ ] | home-08 | A partner or donor logo | `images/partner-logo-8.png` | 500 px wide, transparent PNG |

Get the final logo list and written permission to display each logo first.

Replace the one `<li>` line under each slot comment with this, using the right number and partner name:

```html
<li class="partners__logo"><img src="pages/home/images/partner-logo-1.png" alt="Partner name" loading="lazy"></li>
```

Fewer than eight logos? Delete the spare slots. More? Copy a line. The scrolling loop is automatic.

## Optional

The three Latest News cards already have photos. Their titles, dates and excerpts are still placeholders, so change a photo if it does not match the final story.
