# SMILS: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `smils.html`
- **Empty slots:** 3
- **Photos come from Google Drive folder:** `08_SMILS`

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | smils-01 | Mobile library van (timeline) | `images/timeline-mobile-library-van.jpg` | 1200 × 800 |
| [ ] | smils-02 | Wide shot of a third library | `images/library-3.jpg` | 1200 × 900 (4:3) |
| [ ] | smils-03 | Mobile library van (its own section) | `images/mobile-library-van.jpg` | 1200 × 900 (4:3) |

One van photo can serve smils-01 and smils-03: use the same file name in both.

**smils-01**: replace the whole `<div class="tl__img is-placeholder" ...> ... </div>` with:

```html
<img class="tl__img" src="images/timeline-mobile-library-van.jpg" alt="Describe the photo" loading="lazy">
```

**smils-02**: replace the whole `<div class="lib__img is-placeholder" ...> ... </div>` with:

```html
<img class="lib__img" src="images/library-3.jpg" alt="Describe the photo" loading="lazy">
```

Its name, location and opening date are placeholders too. Delete the whole `<li class="lib">` if there is no third library.

**smils-03**: replace the whole `<figure class="smils__media van__media is-placeholder" ...> ... </figure>` with:

```html
<figure class="smils__media van__media" data-reveal data-reveal-delay="140">
  <img src="images/mobile-library-van.jpg" alt="Describe the photo" loading="lazy">
</figure>
```
