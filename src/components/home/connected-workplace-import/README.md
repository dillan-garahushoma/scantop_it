# Connected Workplace

The homepage reads the five situations from `zones.js` and their destinations from `intents.js`. The same buttons and detail panels work across layouts.

- A wide layout with a mouse or trackpad shows the office and an advice card on the opposite side of the selected zone. Hover previews. Clicking or pressing Enter makes the selection persist.
- A compact or touch layout opens the selected detail beneath its button with a close-up of the relevant part of the office.
- Close or Escape clears the selection and restores focus to the button that opened it.
- The original artwork is `assets/workplace-scene.png`. The WebP scene preserves its 2:1 framing and the five small WebPs are crops from that same image. `geometry.js` maps the desk, meeting room, entrance, closet and power areas to the full image.
