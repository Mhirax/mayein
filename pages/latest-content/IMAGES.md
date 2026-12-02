# Latest Content: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `latest-content.html`
- **Empty slots:** 13
- **Photos come from Google Drive folder:** `04_Latest_Content`

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | latest-content-01 | Featured video | `images/featured.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-02 | Documentaries, video 1 | `images/documentary-1.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-03 | Documentaries, video 2 | `images/documentary-2.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-04 | Documentaries, video 3 | `images/documentary-3.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-05 | Programme Highlights, video 1 | `images/highlight-1.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-06 | Programme Highlights, video 2 | `images/highlight-2.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-07 | Programme Highlights, video 3 | `images/highlight-3.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-08 | Events, video 1 | `images/event-1.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-09 | Events, video 2 | `images/event-2.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-10 | Events, video 3 | `images/event-3.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-11 | Interviews, video 1 | `images/interview-1.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-12 | Interviews, video 2 | `images/interview-2.jpg` | 1280 × 720 (16:9) |
| [ ] | latest-content-13 | Interviews, video 3 | `images/interview-3.jpg` | 1280 × 720 (16:9) |

## Easiest way: use the YouTube thumbnail

You do not need an image file. Find the `<div class="vid" data-yt="">` just above the slot comment (the featured one is `class="vid vid--feature"`) and paste in the 11-character YouTube video ID. For `https://www.youtube.com/watch?v=abc123DEF45` that is:

```html
data-yt="abc123DEF45"
```

The thumbnail and play button then work by themselves.

## Custom thumbnail

Set `data-yt` as above, **and** replace the whole `<span class="vid__thumb is-placeholder"> ... </span>` with:

```html
<span class="vid__thumb">
  <img src="images/featured.jpg" alt="" loading="lazy">
</span>
```

Without a video ID the thumbnail shows but the play button stays off. Never upload video files to the site. Replace the title, description and `0:00` duration too.
