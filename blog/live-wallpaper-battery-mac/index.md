# Do live wallpapers drain your MacBook's battery? We measured ours

It's the first question people ask about any moving wallpaper, and it's a fair one. Search for it and you'll find old forum threads with no answer and vendor FAQs saying "barely". What you won't find is a number.

So here are ours, along with what actually costs energy, so you can judge any wallpaper app, not just Pane.

## Where the energy goes

A wallpaper doesn't use power because it moves. It uses power because of **how often something gets redrawn**, and **how much work each redraw takes**.

- **Video wallpapers** decode a compressed video, usually 4K at 30 or 60 frames a second, all day. Apple silicon has very efficient video decoders, so this is cheaper than it used to be, but it still means 30 to 60 full-screen frames every second, on every display.
- **Real-time 3D or web wallpapers** run a render loop, often at the display's refresh rate. A web page as a wallpaper is a whole browser engine left running behind your windows.
- **Pre-rendered "dynamic" wallpapers,** like Apple's own, swap a still image a few times a day. They cost next to nothing, and they also barely move.

The rest is housekeeping, and it matters just as much. Does the app stop when you can't see the desktop? When an app is full screen? When the screen is locked? Most of the time your desktop is covered by windows. A wallpaper that keeps rendering behind them is spending energy on pixels nobody sees.

## What Pane does differently

Pane's scenes move slowly on purpose: clouds drift with the wind, colour follows the real sun. Slow motion doesn't need 60 frames a second. So Pane draws **a couple of frames a second** and lets macOS cross-fade between them. The compositor does that blending, and it's work your Mac is already doing for every window. Your eye sees continuous movement; the GPU sees about two frames a second.

On top of that, by default Pane:

- **Sleeps** when the desktop is covered, when an app is full screen, and when the screen is locked.
- **Pauses** in Low Power Mode.
- **Halves its frame rate** on battery.

## The numbers

We measured the Pane agent as the real wallpaper on an M1 Max on mains power: a 5K main display (7680×3240 pixels), the built-in Retina screen, and a third portrait display. CPU is total process time over 60 seconds. Energy is Activity Monitor's Energy Impact, averaged over 30 samples. Nothing was paused during the runs.

| Setup | CPU | Memory | Energy Impact |
|---|---|---|---|
| 5K display only | 0.12 % | 40 MB | 0.06 |
| 5K + built-in | 0.17 % | 57 MB | 0.12 |
| All three displays | 0.22 % | 64 MB | 0.15 |

For scale, open Activity Monitor now and compare those figures with your browser or chat app. Screen brightness will matter far more to your battery than Pane does. We publish these numbers because "barely" isn't a number.

## How to check any wallpaper app yourself

1. Open **Activity Monitor → Energy**. Sort by "Energy Impact", and watch the wallpaper app for a minute with the desktop visible.
2. Then cover the desktop with a full-screen app. A well-behaved wallpaper should drop to roughly zero.
3. Unplug, and check again. Does the app do anything different on battery?
4. Look in its settings for pause rules: covered, full screen, locked, Low Power Mode.

If an app passes all four checks, you can stop worrying about it.

## Questions

### Do live wallpapers drain a MacBook's battery?

It depends on how they're built. Video wallpapers decode 30–60 frames a second all day and keep running behind your windows unless the app pauses them. A wallpaper that draws a few frames a second and pauses when the desktop is hidden has very little effect; screen brightness matters far more.

### How much CPU does Pane use?

We measured 0.12 % CPU and 40 MB of memory with one 5K display, and 0.22 % CPU and 64 MB with three displays, on an M1 Max.

### Does Pane pause on battery or in Low Power Mode?

Yes. By default Pane halves its frame rate on battery, pauses in Low Power Mode, and sleeps when the desktop is covered, an app is full screen or the screen is locked.

## Try it

Pane is a living wallpaper for Mac: calm, abstract colour moved by your weather, the real sun and your day. Watch it in Activity Monitor yourself during the 7-day free trial. After that it's €25 once, with no subscription.

[Download Pane](https://pane.pedrothomaz.pt/?ref=blog-battery)

---
Published 2026-12-11 by Pedro Thomaz · https://pane.pedrothomaz.pt/blog/live-wallpaper-battery-mac/
