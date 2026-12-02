# How to add images to the MAYEIN website

You need a code editor (VS Code is free) and a web browser. There is nothing to install or build.

## What is missing

The striped boxes marked IMAGE NEEDED, PHOTO NEEDED, THUMBNAIL NEEDED or LOGO are empty slots. Each page folder has an IMAGES.md listing its slots, file names, sizes and the code to paste.

| Done | Page | Empty slots | Instructions |
|---|---|---|---|
| [ ] | Home | 8 | [pages/home/IMAGES.md](../pages/home/IMAGES.md) |
| [ ] | About Us | 2 | [pages/about/IMAGES.md](../pages/about/IMAGES.md) |
| [ ] | Our Team | 13 | [pages/team/IMAGES.md](../pages/team/IMAGES.md) |
| [ ] | SMILS | 3 | [pages/smils/IMAGES.md](../pages/smils/IMAGES.md) |
| [ ] | Projects | 9 | [pages/projects/IMAGES.md](../pages/projects/IMAGES.md) |
| [ ] | Shop | 8 | [pages/shop/IMAGES.md](../pages/shop/IMAGES.md) |
| [ ] | Latest Content | 13 | [pages/latest-content/IMAGES.md](../pages/latest-content/IMAGES.md) |
| – | Donate | 0 | [pages/donate/IMAGES.md](../pages/donate/IMAGES.md) |

Total: 56.

## Steps for each image

1. Open the page's IMAGES.md and pick a slot, such as `about-01`.
2. Crop the photo to the listed size. Compress it to under 300 KB at squoosh.app or tinypng.com.
3. Save it in that page's `images` folder with the listed file name.
4. Open the file to edit and search (Ctrl+F) for `IMAGE SLOT about-01`.
5. Below that comment, replace the placeholder with the code from IMAGES.md. Delete the comment.
6. Write the `alt` text: one short sentence saying what is in the photo.
7. Open the page in a browser and check it in a wide window and a narrow one.
8. Tick the slot in IMAGES.md.

Projects and Latest Content work a little differently; follow their IMAGES.md.

## Rules

- **Consent.** MAYEIN works with children. Only use a photo if consent was given and safeguarding is cleared. If unsure, leave the slot empty and ask.
- **Source.** Use the Google Drive folder named in IMAGES.md. Never use photos from Google Images or random websites.
- **Size.** Under 300 KB. Start with a photo larger than the slot; never stretch a small one.
- **Same shape.** Images in one row must all be the same shape.
- **Names.** Lowercase with dashes and no spaces, except team photos (`Firstname-Lastname.jpg`). Upper and lower case must match the code exactly.
- **No guessing.** Do not invent names, prices, dates or captions. Leave the placeholder.

## If an image does not show

- Check the file name matches exactly, including `.jpg`, `.jpeg` or `.png`.
- Check it is in the right `images` folder. Home is different: its paths start with `pages/home/images/`.
- If a striped background still shows, the word `is-placeholder` was left in the code.
- If the Projects page has no cards, check for a missing comma or quote in `projects.js`.

## Photos already in the project

| Folder | Contents |
|---|---|
| `assets/images/photos/` | Photos used on more than one page. Replacing one changes it everywhere. |
| `assets/images/brand/` | Logo and browser icons |
| `assets/images/unsorted/` | WhatsApp photos not placed yet. Two are exact copies of photos already in use. Confirm consent before using or publishing any. |
| `assets/images/unused/` | Files no page uses |
