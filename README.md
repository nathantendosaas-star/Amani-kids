# Amani Kids Hub

Product image assets for the Amani Kids Hub storefront.

## Image library

All 55 original product and brand images are retained with their original filenames and image data. Files are grouped by product type; clothing images are further separated by garment type and visual product identity so matching product photos stay together.

| Category | Images |
|---|---:|
| Sweaters and cardigans | 9 |
| Clothing outfits and sets | 16 |
| Baby rompers and sleepers | 6 |
| Backpacks | 18 |
| Smaller bags and bag sets | 2 |
| Blankets | 3 |
| Brand image | 1 |
| **Total** | **55** |

## Directory layout

```text
images/
├── clothes/
│   ├── sweaters-cardigans/
│   │   └── [folders grouped by visual design]
│   ├── outfits-sets/
│   │   └── [folders grouped by matching outfit/design]
│   └── baby-rompers/
│       └── [folders grouped by garment type/design]
├── backpacks/
├── bags/
├── blankets/
└── other-items/
    └── brand/
```

## Asset handling

- Original filenames are preserved exactly.
- Existing Git blob objects are reused; image files are moved by changing repository paths only.
- No image has been recompressed, resized, edited, or replaced.
- The brand image is stored separately from sellable product photography.
- When adding new images, keep related views of the same product in the same design folder and preserve source filenames.
