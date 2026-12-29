# Mac wallpaper sizes: the right pixels for every MacBook and iMac

The right wallpaper size is your screen's native resolution, in pixels. For a 13-inch MacBook Air that's **2560 × 1664**, and for a 14-inch MacBook Pro **3024 × 1964**. If you want one file for every Mac, use **5120 × 2880**.

## Wallpaper size for every recent Mac

These are the native resolutions in Apple's own specifications.

| Mac or display | Wallpaper size (pixels) | Shape |
|---|---|---|
| MacBook Neo 13" | 2408 × 1506 | 16:10 |
| MacBook Air 13" (M2 and later) | 2560 × 1664 | a little taller than 16:10 |
| MacBook Air 15" | 2880 × 1864 | a little taller than 16:10 |
| MacBook Pro 14" | 3024 × 1964 | a little taller than 16:10 |
| MacBook Pro 16" | 3456 × 2234 | a little taller than 16:10 |
| iMac 24" (4.5K) | 4480 × 2520 | 16:9 |
| Studio Display and Studio Display XDR (5K) | 5120 × 2880 | 16:9 |
| Pro Display XDR (6K) | 6016 × 3384 | 16:9 |

And some older Macs that are still on many desks:

| Older Mac | Wallpaper size (pixels) |
|---|---|
| MacBook Air 13" with Retina display (Intel and M1) | 2560 × 1600 |
| MacBook Pro 13" with Retina display (Intel, M1 and M2) | 2560 × 1600 |
| MacBook Pro 16" (Intel, 2019) | 3072 × 1920 |
| iMac 27" with 5K display | 5120 × 2880 |

A Mac mini, Mac Studio or Mac Pro has no screen of its own, so go by the monitor: 3840 × 2160 for a 4K display, 2560 × 1440 for a QHD one.

The odd MacBook numbers come from the notch. The picture area is 16:10, and the menu bar gets an extra strip above it: a 14-inch MacBook Pro is 3024 × 1890 plus 74 rows of pixels, a 13-inch MacBook Air 2560 × 1600 plus 64. Your wallpaper covers that strip too, so include it.

## Why your Mac shows a smaller number

Look in System Settings → Displays and a 14-inch MacBook Pro may say 1512 × 982, not 3024 × 1964. Both are right. macOS measures the desktop in points, and on a Retina display each point is drawn with several pixels. The resolution you pick there changes how big text and windows look, not how many pixels the screen has.

So choose a wallpaper by the pixel size in the tables above. To see your own, open Apple menu → About This Mac → More Info → Displays.

## One file for every Mac: 5K, and what gets cropped

If you only keep one file, make it 5120 × 2880. It fills an iMac or a Studio Display edge to edge and has pixels to spare for every MacBook.

The catch is the shape. A 5K image is 16:9 and MacBooks are taller, so with Fill Screen macOS trims the left and right sides. This is how much you lose:

| 5K image on | Cut from each side | Total |
|---|---|---|
| MacBook Neo 13" | about 5 % | 10 % |
| MacBook Air 13" | about 7 % | 13 % |
| MacBook Air 15" | about 7 % | 13 % |
| MacBook Pro 14" | about 7 % | 13 % |
| MacBook Pro 16" | about 6 % | 13 % |

With an abstract image you won't notice. With a photo, keep faces and anything else you care about away from the edges.

If you only use MacBooks, a better single size is **3456 × 2234**. It's made for the 16-inch MacBook Pro, and every Air and Pro since the notch has almost the same shape, so less than 1 % is cropped. On a MacBook Neo it loses about 3 % of its height.

That's why our [free wallpapers](https://pane.pedrothomaz.pt/wallpapers/?ref=blog-resolution) come in both sizes: 5120 × 2880 for desktops and 3456 × 2234 for MacBooks. [Dune](https://pane.pedrothomaz.pt/wallpapers/dune/) is a light one to start with, [Nocturne](https://pane.pedrothomaz.pt/wallpapers/nocturne/) a dark one.

## How to check the size of an image

- **In Finder:** select the file and press Command-I. The size is under More Info, next to Dimensions.
- **In Preview:** open the image and press Command-I.
- **In Terminal:** type `sips -g pixelWidth -g pixelHeight` and a space, drag the file into the window, and press Return.

If the image is larger than your screen, leave it alone: macOS scales it down well. If it's smaller, look for a bigger original. Enlarging it in an editor adds pixels, not detail.

## Why wallpapers look soft

- **The image is too small.** A 1920 × 1080 image on a 5K display is stretched to more than twice its size in each direction. That detail can't be brought back.
- **The wrong fill option.** For your own photos, check the menu in System Settings → Wallpaper. Fill Screen is usually right; Fit to Screen leaves bars; Stretch to Fill Screen distorts.
- **Heavy compression.** Very small JPEGs show blocky patches in skies and gradients. For comparison, our own 5K wallpapers are JPEGs of 4.6 to 4.9 MB each.
- **Banding in gradients.** Smooth gradients can show visible steps on large screens. We wrote a whole post on [why gradients band and how grain fixes it](https://pane.pedrothomaz.pt/blog/wallpaper-banding-grain/).

## Multiple displays

Each display can have its own wallpaper, at its own size. If you connect a MacBook to a 5K monitor, give each the right file rather than one image for both. Here's [how to set a different wallpaper on each display](https://pane.pedrothomaz.pt/blog/different-wallpaper-each-display-mac/).

## What about live wallpapers?

A video wallpaper has the same problem as a still, multiplied: a 1080p video on a 5K screen looks soft, and a true 5K video is heavy to decode all day. We compared the options in [Wallpaper Engine for Mac](https://pane.pedrothomaz.pt/blog/wallpaper-engine-mac/).

**Pane** has no file size to match. It draws its soft colour fields live, in the shape of each display, and lays the film grain on top at the display's native resolution, one grain per pixel. It stays light: we measured 0.12–0.22 % CPU on one to three displays, including 5K.

## Questions

### What size should a MacBook Air wallpaper be?

2560 × 1664 pixels for the 13-inch MacBook Air (M2 and later) and 2880 × 1864 pixels for the 15-inch. The older 13-inch Air with an M1 or Intel chip and a Retina display is 2560 × 1600.

### How many pixels is a MacBook Neo background?

2408 × 1506 pixels, on a 13-inch screen. A 5K image (5120 × 2880) also works: macOS crops about 5 % from each side.

### What size is a MacBook Pro wallpaper?

3024 × 1964 pixels for the 14-inch MacBook Pro and 3456 × 2234 pixels for the 16-inch.

### What is the best wallpaper size for any Mac?

5120 × 2880 pixels (5K). It fills an iMac or Studio Display exactly and scales down cleanly on every MacBook, with a small crop at the sides.

### Why does my Mac wallpaper look blurry?

Usually it's smaller than your screen, so macOS stretches it. Use an image at least as large as your display's native resolution, saved with high quality, and choose Fill Screen in System Settings → Wallpaper.

## Try it

Grab a free 5K still from the gallery, or try Pane free for 7 days to have it move. After that it's €25 once.

[Download Pane](https://pane.pedrothomaz.pt/?ref=blog-resolution)

---
Published 2026-12-11 by Pedro Thomaz · https://pane.pedrothomaz.pt/blog/mac-wallpaper-resolution/
