# Shop: images to add

> First time? Read [How to add images](../../docs/HOW-TO-ADD-IMAGES.md). It has the size, consent and alt-text rules.

- **File to edit:** `shop.html`
- **Empty slots:** 8
- **Photos come from Google Drive folder:** `09_Shop`

## How we make our products

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | shop-01 | Making a product, photo 1 | `images/how-we-make-1.jpg` | 1200 × 900 (4:3) |
| [ ] | shop-02 | Making a product, photo 2 | `images/how-we-make-2.jpg` | 1200 × 900 (4:3) |
| [ ] | shop-03 | Making a product, photo 3 | `images/how-we-make-3.jpg` | 1200 × 900 (4:3) |
| [ ] | shop-04 | Making a product, photo 4 | `images/how-we-make-4.jpg` | 1200 × 900 (4:3) |

Replace the whole `<div class="make__img is-placeholder" ...> ... </div>` with:

```html
<div class="make__img">
  <img src="images/how-we-make-1.jpg" alt="Describe the photo" loading="lazy">
</div>
```

## Products

| Done | Slot | What it shows | Save the file as | Size |
|---|---|---|---|---|
| [ ] | shop-05 | Product 1 | `images/product-1.jpg` | 1000 × 1000 (square) |
| [ ] | shop-06 | Product 2 | `images/product-2.jpg` | 1000 × 1000 (square) |
| [ ] | shop-07 | Product 3 | `images/product-3.jpg` | 1000 × 1000 (square) |
| [ ] | shop-08 | Product 4 | `images/product-4.jpg` | 1000 × 1000 (square) |

Replace the whole `<div class="product__img is-placeholder" ...> ... </div>` with:

```html
<div class="product__img">
  <img src="images/product-1.jpg" alt="Product name" loading="lazy">
</div>
```

Use well-lit photos on a plain background. Change the number in the file name for each slot. The sentences, product names and prices are placeholders too.
