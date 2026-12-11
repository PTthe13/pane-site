# macOS dynamic wallpapers, explained (and what they can't do)

Apple introduced Dynamic Desktop in macOS Mojave: a wallpaper that shifts from morning to night. Years later it's still one of the most confusing settings on the Mac. Forum threads about macOS Tahoe are full of people asking why their "dynamic" wallpaper looks like a still picture.

Here's how it works, how to fix the common problems, and where its limits are.

## How Dynamic Desktop works

A dynamic wallpaper is a single HEIC file holding several still photos of the same scene: dawn, midday, dusk, night. Inside the file is a table saying which photo to show at which **sun position** or time. macOS works out where the sun is for you and picks the matching photo.

So it isn't animated. It's a slideshow with a few slides a day, timed to the sun. That's why it costs almost nothing, and also why it can look frozen: between two transitions, it is frozen.

## Common problems, and fixes

**"It only switches between light and dark."** Some wallpapers have just two variants, light and dark. In System Settings → Wallpaper, check whether a wallpaper offers "Dynamic" or only "Automatic" (which follows light/dark mode).

**"It never changes."** Make sure you picked the Dynamic option in the wallpaper's menu, not a fixed Light or Dark version.

**"It changes at the wrong time."** Dynamic Desktop needs your location to know where the sun is. Check that Location Services is on in Privacy & Security, and that System Services are allowed to use it. Without it, the timing can be off.

**"Tahoe's landscape wallpapers don't animate."** Users report mixed results here. Some say the landscape wallpapers only move as screen savers and stay still on the desktop; others see them shift through the day. Check what your Mac actually does, and whether Appearance is set to Auto.

## What Dynamic Desktop can't do

Its limits come from its design.

- **It knows the time, not the weather.** A grey, rainy midday looks the same as a bright one.
- **It has a handful of states.** It shows a few photos per day, with nothing in between.
- **It doesn't know about you.** Your day, your next meeting, your Mac: none of it is reflected.

That's fine if all you want is a gentle light shift. But the idea behind it, a desktop that reflects the world outside, can go much further.

## Going further: a desktop moved by the real sky

**Pane** takes the same idea and makes it continuous and live:

- It computes the **real sun** for your location on the Mac, with no network needed. Dawn, dusk and night look like dawn, dusk and night, and everything in between is smooth.
- It reads the **actual weather** where you are, from MET Norway, once an hour: wind speed and direction, temperature, cloud, rain. A windy afternoon drifts faster. A cloudy day is softer.
- If you opt in, it also reflects **your day**: your next meeting, your battery, how hard your Mac is working.

Changes glide over minutes, so nothing ever jumps. The scenes are abstract colour, not photos, so you never read a number; you notice. Pane also comes with a matching screen saver and can set your Lock Screen to match.

It's light, too: about 0.1–0.2 % CPU on our test machine, because it draws a couple of frames a second and lets macOS blend between them.

## Questions

### Why does my Mac's dynamic wallpaper look like a still picture?

Because it is one, most of the time. A Dynamic Desktop wallpaper is a set of still photos that macOS swaps a few times a day based on the sun's position, so between transitions nothing moves.

### Does Dynamic Desktop need Location Services?

Yes, to know where the sun is for you. Turn on Location Services in System Settings → Privacy & Security, or the timing can be off.

### Is there a wallpaper that follows the real weather on Mac?

Pane does. It follows the real sun computed on your Mac and the weather for your town from MET Norway, refreshed once an hour, and changes smoothly over minutes.

## Try it

Keep Dynamic Desktop if a few photos a day is enough for you. If you want the sky itself, try Pane free for 7 days. After that it's €25 once, with no subscription.

[Download Pane](https://pane.pedrothomaz.pt/?ref=blog-dynamic)

---
Published 2026-12-11 by Pedro Thomaz · https://pane.pedrothomaz.pt/blog/dynamic-wallpaper-mac/
