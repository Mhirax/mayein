# Projects: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `projects.js (not the .html files)`
- **Empty slots:** 9
- **Photos come from Google Drive folder:** `03_Projects`

`projects.html` (the list) and `project.html` (one project) are both drawn from `projects.js`. See one project at `project.html?p=role-model-series`.

## Galleries

Each project needs 3 to 5 gallery photos. Oyo e-Literacy already has three.

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | projects-01 | School Girls General Assembly, gallery photo 2 | `images/school-girls-general-assembly-gallery-2.jpg` | 1200 × 900 or larger |
| [ ] | projects-02 | School Girls General Assembly, gallery photo 3 | `images/school-girls-general-assembly-gallery-3.jpg` | 1200 × 900 or larger |
| [ ] | projects-03 | SMART Library Project, gallery photo 3 | `images/smart-library-project-gallery-3.jpg` | 1200 × 900 or larger |
| [ ] | projects-04 | Role Model Series, gallery photo 1 | `images/role-model-series-gallery-1.jpg` | 1200 × 900 or larger |
| [ ] | projects-05 | Role Model Series, gallery photo 2 | `images/role-model-series-gallery-2.jpg` | 1200 × 900 or larger |
| [ ] | projects-06 | Role Model Series, gallery photo 3 | `images/role-model-series-gallery-3.jpg` | 1200 × 900 or larger |
| [ ] | projects-07 | Nationwide Reading Campaign, gallery photo 2 | `images/nationwide-reading-campaign-gallery-2.jpg` | 1200 × 900 or larger |
| [ ] | projects-08 | Nationwide Reading Campaign, gallery photo 3 | `images/nationwide-reading-campaign-gallery-3.jpg` | 1200 × 900 or larger |

Replace the slot comment with one line. Keep the comma at the end:

```js
{ src: 'images/role-model-series-gallery-1.jpg', alt: 'Describe the photo' },
```

Use double quotes around the description if it contains an apostrophe.

The WhatsApp photos in `assets/images/unsorted/` include several printed "Oyo State School Girls General Assembly". They are likely candidates for projects-01 and projects-02 once consent is confirmed. Compress them first; most are over 300 KB.

## Sixth project (projects-09)

The empty sixth card disappears once a sixth project is added. Put a comma after the last project, then add below it (hero photo 1200 × 800):

```js
{
  slug: 'short-name-with-dashes',
  title: 'Project title',
  oneLiner: 'One sentence.',
  hero: 'images/short-name-hero.jpg',
  heroAlt: 'Describe the photo',
  gallery: [],
  challenge: null, did: null, impact: null
}
```
