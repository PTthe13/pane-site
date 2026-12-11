# Drive your wallpaper with your own data using Shortcuts

Out of the box, Pane's scenes move with the weather, the real sun, your next meeting, your battery and how hard your Mac is working. But the most interesting signal is often one only you know about.

Maybe it's how many steps you've walked. How long you've been in focus today. Whether your build is green. How close you are to this month's goal.

Pane has a Shortcuts action for that: **Set Pane Custom Signal.**

## How custom signals work

Pane has three custom signals: **Custom 1, 2 and 3**. Each one takes a number from **0 to 100**.

1. In the **Shortcuts** app, add the **Set Pane Custom Signal** action. Pick a signal and give it a value.
2. In Pane, open a scene and click one of its inputs (the small chips under the scene's name). Under **From Shortcuts**, choose the custom signal.
3. That's it. When the value changes, the scene glides to match over about twenty seconds. Nothing jumps.

Pane remembers the last value across restarts. Until you set one, it sits at 50.

You can map a custom signal to any input of any scene, so the same number can speed up Drift, warm up Bloom or tighten Halo, whichever feels right.

## Five recipes

**1. Steps toward a goal.** Use the Health actions to get today's step count. Divide by your goal, multiply by 100, and send it to Custom 1. Map it to a scene's warmth. Your desktop gets warmer as you move more. Run it every hour with a personal automation.

**2. Focus time.** Every time a Focus ends, add the minutes to a number stored in a file, and send the day's total as a share of your target. Watch the desktop fill up over a deep-work day.

**3. Build status (for developers).** Use "Get Contents of URL" on your CI's status API (GitHub Actions, for example) and send 100 for passing, 0 for failing. Map it to a scene's colour or calm. A red build becomes a mood you notice, not a notification you dismiss. Credentials stay in your shortcut, on your Mac.

**4. A number you're watching.** A product's daily sales, a stock price relative to your target, a fundraiser's progress. Fetch it, scale it 0–100, and send it. It's peripheral awareness, without a tab to refresh.

**5. Days to a deadline.** Work out the days left until a launch or an exam, and scale them so 30 days is 0 and launch day is 100. Run it once each morning. Map it to a scene's intensity, so the desktop builds slowly as the date gets closer. (For your inbox you don't need Shortcuts at all: Pane can read Apple Mail's unread count directly, if you opt in.)

## Other actions

Pane also comes with actions to **Set Pane Scene**, **Next Pane Scene**, **Pause Pane**, **Resume Pane** and **Save Pane Moment** (a full-resolution still of what's on screen now). Together with Pane's Focus filter, you can build things like:

- a different scene for writing, coding and meetings,
- pausing the wallpaper when you start presenting,
- saving a still of every sunset scene, to collect a month of evenings.

## Private, as always

Shortcuts run on your Mac, and so does Pane. Custom signals never leave the machine; Pane only sees a number between 0 and 100 and has no idea what it means. That's the point: your data, as abstract art.

## Questions

### Can Shortcuts change my Mac wallpaper?

Yes. With Pane you can set the scene, go to the next scene, pause, resume, save a still, and send your own values with "Set Pane Custom Signal".

### What is a Pane custom signal?

One of three values (0–100) you set from Shortcuts and map to any scene input. The scene glides to the new value over about 20 seconds, and Pane remembers it across restarts.

### Does my data leave the Mac?

No. Shortcuts and Pane both run on your Mac, and Pane only ever sees a number between 0 and 100.

## Try it

Pane is a living wallpaper for Mac. Try it free for 7 days; after that it's €25 once.

[Download Pane](https://pane.pedrothomaz.pt/?ref=blog-shortcuts)

---
Published 2026-12-11 by Pedro Thomaz · https://pane.pedrothomaz.pt/blog/shortcuts-custom-signals/
