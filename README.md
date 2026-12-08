# Tooltip UI Upgrade — Video Recreation

Runnable vanilla HTML/CSS/JS project recreated from the uploaded 12-second video titled **UPGRADE YOUR TOOLTIP UI — HTML | CSS**.

## UI elements visible in the video
- Title: UPGRADE YOUR TOOLTIP UI / HTML | CSS.
- Basic Tooltip button with a small dark tooltip reading “Simple Tooltip”.
- Premium Tooltip button in a blue gradient.
- Premium Access popover card containing:
  - Blue square lightning icon.
  - “Premium Access” heading.
  - “Unlock advanced tools and faster workflow with our latest premium experience.”
  - Faster Performance
  - Modern Components
  - Unlimited Access
  - Upgrade Now CTA.
- Closing callout: “FOLLOW FOR MORE UI UPGRADES” and “FOLLOW US”.

## Source preview fragments
The visible HTML source panel includes `premium`, `premium-btn`, `premium-card`, `icon`, `Premium Access`, and comments for Features and CTA Button. The CSS panel visibly shows `.premium-card` with a width around 320px, 18px padding, 22px radius, white background and soft shadow, plus a 46px icon with a blue gradient. These source concepts and values are reflected in the implementation. The source preview is small and does not expose the complete original code; the remaining interaction and responsive styles are reconstructed.

## Interactions
- Basic tooltip appears on hover and keyboard focus.
- Premium access card appears on hover, keyboard focus, or button click (touch-friendly).
- Clicking outside closes the click-opened premium tooltip.
- Escape closes the tooltip and returns focus to its trigger.
- Upgrade Now and Follow Us show demo feedback.
- Responsive layout and reduced-motion support.

## Run locally

Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Limitations
This is a front-end interaction demo. The Upgrade Now button is not connected to a payment, subscription or account service. Follow Us does not navigate to a social profile until you add your own link. Original source code is not fully readable in the video; this is a complete reconstruction based on visible screens and code fragments.
