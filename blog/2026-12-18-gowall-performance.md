---
title: gowall got a lot faster
description: Benchmarks for faster PNG encoding, GIF creation, gradients and batch image processing in gowall.
slug: gowall-performance
authors:
  - name: Achno
    title: I'm just a silly little guy who likes Go, Image processing and Computer Vision
    url: https://github.com/Achno
    image_url: https://avatars.githubusercontent.com/u/129212519?s=400&v=4
    socials:
      github: https://github.com/Achno
tags: [go, performance, image-processing]
hide_table_of_contents: false
---

## TL;DR

| Command | Before | After |
| --- | --- | --- |
| `convert -t` | 1301 ms | 542 ms (2.4×) |
| `convert -r` | 2585 ms | 562 ms (4.6×) |
| `invert` | 1253 ms | 543 ms (2.3×) |
| `pixelate` | 899 ms | 485 ms (1.9×) |
| `effects flip` | 1505 ms | 556 ms (2.7×) |
| `effects mirror` | 1558 ms | 539 ms (2.9×) |
| `effects grayscale` | 938 ms | 472 ms (2.0×) |
| `effects br` | 1775 ms | 546 ms (3.3×) |
| `effects tilt` | 4136 ms | 685 ms (6.0×) |
| `draw border` | 1249 ms | 544 ms (2.3×) |
| `draw round` | 1443 ms | 607 ms (2.4×) |
| `draw grid` | 1236 ms | 562 ms (2.2×) |
| `resize` | 745 ms | 511 ms (1.5×) |
| `stack` (3 jpgs) | 1134 ms | 348 ms (3.3×) |
| `gif` from 12 photos | 9737 ms | 790 ms (12.3×) |
| `color gradient` 4K | 2134 ms | 78 ms (27.3×) |

All times are for the whole command (load + process + save) on a `3584×2048` image. The `gif` and `gradient` rows use other inputs, see below.

<!-- truncate -->

## 1. Stop asking for 1 pixel at a time

| Effect | Before | After |
| --- | --- | --- |
| flip | 264 ms, 7.3M allocs | 7 ms, 41 allocs |
| mirror | 261 ms, 7.3M allocs | 6 ms, 36 allocs |
| grayscale | 198 ms, 7.3M allocs | 5 ms, 36 allocs |
| brightness | 438 ms, 14.7M allocs | 7 ms, 37 allocs |
| tilt | 3524 ms, 108M allocs | 254 ms, 1.5K allocs |

The same for the other commands:

| Step | Before | After |
| --- | --- | --- |
| replace | 1303 ms, 10.9M allocs | 28 ms, 41 allocs (46×) |
| nearest neighbour | 1633 ms, 7.3M allocs | 76 ms, 39 allocs (22×) |
| pixelate | 319 ms, 7.5M allocs | 12 ms, 80 allocs (26×) |
| extract | 219 ms, 7.3M allocs | 4.4 ms, 93 allocs (50×) |

And `gowall color gradient`, which now also builds its color map only 1 time:

| Gradient | Before | After |
| --- | --- | --- |
| 1920×1080, rgb | 586 ms | 36 ms (16.2×) |
| 3840×2160, rgb | 2134 ms | 78 ms (27.3×) |
| 3840×2160, hcl | 7150 ms | 544 ms (13.2×) |
| 3840×2160, luvlch | 6559 ms | 455 ms (14.4×) |

## 2. Save PNGs 7.4× faster with fastpng

`fastpng` is now the default for every PNG gowall writes. It also makes image previews in `kitty` faster.

| Command | Before | After |
| --- | --- | --- |
| save 1 4K image | 906 ms | 122 ms (7.4×) |
| `invert` | 1271 ms | 554 ms (2.3×) |
| `effects flip` | 1270 ms | 554 ms (2.3×) |
| `convert -t` | 1118 ms | 544 ms (2.1×) |

## 3. GIFs {#gif}

- [GIF frames](/more_Image_processing/gif) now follow the order you pass to `--batch`.

| Command | Before | After |
| --- | --- | --- |
| `gif` from 12 photos | 9737 ms | 790 ms (12.3×) |
| `ascii` on a 101 frame gif | 4607 ms | 3526 ms (1.3×) |
| `ascii` on a 120 frame gif | 2563 ms | 1825 ms (1.4×) |

## 4. kmeans background removal

| Image | Before | After |
| --- | --- | --- |
| 2200×1760 JPEG | 2372 ms | 471 ms (5.0×) |
| 3584×2048 PNG | 6407 ms | 1065 ms (6.0×) |

## 5. Half the memory with `--dir` / `--batch` {#batch-memory}

Before, gowall loaded **all** images at the same time. 50 wallpapers = 50 images in memory. With many big images, gowall could run out of memory and crash.

Now gowall works on at most **1 image per CPU core** at a time.

| Command | Before | After |
| --- | --- | --- |
| `invert --dir`, 48 × 3584×2048 PNG | 6.5–9.2 s, 3.6–3.8 GB peak | 6.0 s, 1.8–1.9 GB peak |
| `convert --dir`, 12 JPEGs | 441 ms | 444 ms (no change) |

Same speed (or faster), half the memory.

## 6. AI models (background removal) {#background-removal}

- The models now start about **40% faster**. Gowall loaded the model 2 times. Now 1 time.

## 7. Smaller JPEGs with jpegli {#jpegli}

[`gowall compress`](/compression) now uses `jpegli` by default for `.jpeg` and `.jpg`. Here’s how both encoders handled the same 7.07 MB JPEG (13973×7208) at quality 70.

```bash
gowall compress img.jpeg -q 70 --output jpegli.jpeg
gowall compress img.jpeg -q 70 -m lossyjpeg --output old.jpeg
```

| Encoder | File size | Size reduction |
| --- | --- | --- |
| `lossyjpeg` | 6.93 MB | 2.0% |
| `jpegli` | 4.36 MB | **38.3%** |

You can still use the previous encoder with `-m lossyjpeg` or `-m lossyjpg`.

## Small fixes

- Gowall loads a [JSON theme](/more_Image_processing/extractColorPalette#save-the-colors-as-a-theme-----json-new) once per batch. This fixes a race that could occur when multiple workers loaded the same theme.
- [Theme conversion](/conversions/convertToTheme#soft-edges--smooth-gradients-fix) preserves translucent edges and reduces banding in gradients.

## Try it

Update gowall and run your usual commands. You do not have to change anything.
