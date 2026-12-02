# Our Team: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `team.html`
- **Empty slots:** 13
- **Photos come from Google Drive folder:** `06_Our_Team`

## Founder

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | team-01 | Founder / CEO portrait | `images/founder.jpg` | 800 × 1000 (tall) |

Replace the whole `<div class="person__photo person__photo--feature is-placeholder" ...> ... </div>` with:

```html
<div class="person__photo person__photo--feature">
  <img src="images/founder.jpg" alt="Founder name, Founder and CEO" loading="lazy">
</div>
```

## Core team

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | team-02 | Core team, person 1 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-03 | Core team, person 2 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-04 | Core team, person 3 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-05 | Core team, person 4 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |

## Board and advisors

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | team-06 | Board and advisors, person 1 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-07 | Board and advisors, person 2 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-08 | Board and advisors, person 3 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-09 | Board and advisors, person 4 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |

## Interns and volunteers

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | team-10 | Interns and volunteers, person 1 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-11 | Interns and volunteers, person 2 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-12 | Interns and volunteers, person 3 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |
| [ ] | team-13 | Interns and volunteers, person 4 | `images/Firstname-Lastname.jpg` | 800 × 1000 (tall) |

Under each slot comment, replace the whole `<div class="person__photo is-placeholder" ...> ... </div>` with:

```html
<div class="person__photo">
  <img src="images/Firstname-Lastname.jpg" alt="Firstname Lastname" loading="lazy">
</div>
```

Name each file after the person. Then fill in the Name and Role in the same card, and the year heading in the interns section. Each person must approve their own photo, name and bio.

To add someone, copy a whole `<li class="person"> ... </li>` block. To remove an empty card, delete the whole block.
