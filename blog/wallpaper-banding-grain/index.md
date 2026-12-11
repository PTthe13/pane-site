# Why gradient wallpapers band, and how grain fixes it

You find a beautiful soft gradient, set it as your wallpaper, and on your big screen it isn't smooth at all. You can see stripes: faint steps where one shade jumps to the next, like contour lines across the sky.

That's **banding**, and it's one of the most common reasons a gradient wallpaper looks cheap. The fix is surprising: add noise.

## Why banding happens

Most images store each colour channel with **8 bits**: 256 levels from dark to light. That sounds like plenty, until you stretch a gradient across a screen 5,000 pixels wide.

Say your gradient goes from a deep violet to a slightly lighter violet. The two colours might be only 30 levels apart. Spread 30 steps across 5,000 pixels and each step is a band about 170 pixels wide, with a hard edge between neighbours. Your eye is very good at seeing edges, so it finds every one.

It gets worse when:

- the gradient is **subtle** (few levels between start and end),
- the image is **compressed** (JPEG smooths away fine detail, then adds blocky steps),
- the screen is **large** and **bright**.

Soft, muted gradients, the kind people want for a calm desktop, are the most likely to band.

## Why grain fixes it

The fix is called **dithering**. Instead of letting a whole region sit on one level and then jump, you add a tiny bit of random noise to every pixel. Neighbouring pixels land on slightly different levels, so the hard edges dissolve into a fine texture. Your eye averages the texture and sees a smooth gradient, with more apparent shades than the file actually contains.

Film photographers never had this problem, because film grain did the dithering for them. That's also why a little grain makes a digital gradient feel more physical, more like a print than a screen.

Two details matter:

- **The grain must be fine.** It should be about one pixel in size, at the display's native resolution. Scaled-up grain looks like dirt.
- **It must be subtle.** Just enough to break the bands, not enough to look noisy.

## Why many grainy wallpapers still look wrong

A still image with grain baked in has a problem: when macOS scales it to your screen, the grain gets scaled too. On a display smaller than the image, the grain is averaged away and banding can come back. On a larger one, it's enlarged into blotches.

## How Pane does it

In **Pane**, every scene is drawn live at your display's native resolution, and the film grain is added at that same resolution: one grain per physical pixel, on every display, whether it's a MacBook Air or a 6K monitor. So the gradients stay smooth and the texture stays fine, however big the screen.

The scenes also move slowly, with the weather, the real sun and your day. The grain itself stays put, fixed to each pixel, so it never shimmers or crawls as the colour drifts underneath: like light moving behind a sheet of fine film.

If you just want stills, our [free 5K wallpapers](https://pane.pedrothomaz.pt/wallpapers/?ref=blog-grain) were rendered by Pane with the grain at full resolution. Use the size that matches your screen; see [the right wallpaper size for every Mac](https://pane.pedrothomaz.pt/blog/mac-wallpaper-resolution/).

## Questions

### Why does my gradient wallpaper have stripes?

That's banding. Most images have only 256 levels per colour channel, so a subtle gradient stretched across a large screen jumps visibly from one shade to the next. Compression makes it worse.

### How do I fix banding in a wallpaper?

Use an image with fine grain (dithering) at your screen's native resolution, avoid heavily compressed JPEGs, and use an image at least as large as your display so it isn't scaled.

### Why do gradient wallpapers have grain?

A fine grain dithers the gradient: it breaks up the hard steps between shades so your eye sees a smooth transition. It also gives the image a softer, more film-like feel.

## Try it

Pane is a living wallpaper for Mac with native-resolution grain. Try it free for 7 days; after that it's €25 once.

[Download Pane](https://pane.pedrothomaz.pt/?ref=blog-grain)

---
Published 2026-12-11 by Pedro Thomaz · https://pane.pedrothomaz.pt/blog/wallpaper-banding-grain/
