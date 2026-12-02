# About Us: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `about.html`
- **Empty slots:** 2
- **Photos come from Google Drive folder:** `05_About_Us`

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | about-01 | MAYEIN being founded, 2012 | `images/timeline-2012-founding.jpg` | 1200 × 800 |
| [ ] | about-02 | UN ECOSOC recognition, 2021 | `images/timeline-2021-un-recognition.jpg` | 1200 × 800 |

Under each slot comment, replace the whole `<div class="tl__img is-placeholder" ...> ... </div>` (the div and its two spans) with one line.

Slot about-01:

```html
<img class="tl__img" src="images/timeline-2012-founding.jpg" alt="Describe the photo" loading="lazy">
```

Slot about-02:

```html
<img class="tl__img" src="images/timeline-2021-un-recognition.jpg" alt="Describe the photo" loading="lazy">
```
