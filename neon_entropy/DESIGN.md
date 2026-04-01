# Design System Document: The Neon-Ethos Framework

## 1. Overview & Creative North Star
**Creative North Star: "The Sentinel of Surplus"**

This design system is not a polite utility; it is a high-performance interface for the conscious rebel. We are moving away from the "clunky enterprise" look toward a "Cyber-Editorial" aesthetic. Think of it as a high-end data visualization dashboard meeting a street-style fashion magazine. 

To break the "template" look, we employ **Intentional Asymmetry**. Do not center everything. Use the `24 (8.5rem)` spacing tokens to create massive "voids" of negative space that make the high-intensity neon elements pop. We favor overlapping elements—letting glassmorphic cards slightly bleed over headline text—to create a sense of three-dimensional depth and digital sophistication.

**The Tone:** Smart, slightly sarcastic, and high-energy. The UI should feel like an intelligent AI that’s a little disappointed you let that spinach wilt, but is incredibly excited to help you fix it.

---

## 2. Colors & Surface Architecture

### The Palette
We use a high-contrast foundation to ensure the "Zero-Waste" mission feels like a high-tech directive, not a chore.
*   **Primary (`#00FF9F` / `primary_container`):** Our "Sustain-Tech" Green. Use this for success states and primary CTAs.
*   **Secondary (`#ecb2ff` / `secondary`):** Electric Purple. Use for lifestyle elements and "Spotify-esque" discovery moments.
*   **Tertiary (`#00daf8` / `tertiary_fixed_dim`):** Cyber Blue. Reserved for data-heavy info and technical specs.

### The "No-Line" Rule
**Explicit Instruction:** Prohibit 1px solid borders for sectioning. We do not "box" content. Boundaries are defined by background shifts. 
*   Place a `surface_container_high` module directly onto a `surface` background. 
*   The transition of the dark tones provides enough contrast for the eye without the "cheap" look of a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked obsidian sheets.
1.  **Base Layer:** `surface` (#101414).
2.  **Sectioning:** Use `surface_container_low` for large background areas.
3.  **Content Cards:** Use `surface_container_highest` with a `0.5` opacity blur to create the "Glass" effect.

### The "Glass & Gradient" Rule
Main Action Buttons must use a linear gradient: `primary_container` to `primary_fixed`. This prevents the neon from looking "flat" and gives it a liquid-light appearance. Floating elements must utilize `backdrop-filter: blur(20px)`.

---

## 3. Typography: The Editorial Edge

The hierarchy is designed to feel like a high-tech terminal with premium editorial sensibilities.

*   **Display & Headlines (Space Grotesk):** This is our "Brutalist" voice. Use `display-lg` for hero stats (e.g., "0.0kg WASTED"). Use `headline-md` for punchy, sarcastic headers.
*   **Body & Labels (Manrope):** Clean, utilitarian, and highly legible. Use `body-md` for the bulk of the text. 
*   **The "Vibe" Shift:** Pair a `display-lg` headline in `primary` with a `label-md` subheader in `secondary` for a high-fashion, high-tech contrast.

---

## 4. Elevation & Depth: Tonal Layering

We reject the standard Material Design drop-shadow. We use **Ambient Glows** and **Tonal Stacking**.

*   **The Layering Principle:** To lift a card, move it from `surface_container_low` to `surface_container_highest`. 
*   **Ambient Shadows:** If a "floating" modal is required, use a shadow with a `24px` blur at `8%` opacity, tinted with `primary_fixed_dim`. It shouldn't look like a shadow; it should look like the component is emitting a faint green light onto the surface below.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility on inputs, use `outline_variant` at **15% opacity**. It should be a whisper, not a shout.
*   **Neon Borders:** For "Urgent" or "Featured" items, use a `1px` border with a `primary` or `error` token, but add a `box-shadow: 0 0 10px` of the same color to simulate a neon tube.

---

## 5. Components

### Buttons
*   **Primary:** Rounded `full`. Gradient of `primary_container` to `primary_fixed`. Text in `on_primary_fixed`. No border.
*   **Secondary:** Glassmorphic. `surface_container_highest` with a `10%` `primary` ghost border. 
*   **Tertiary:** Text-only in `secondary_fixed_dim` with an underline that appears only on hover.

### Glassmorphic Cards
*   **Style:** No solid backgrounds. Use `surface_container_highest` at `60%` opacity with `backdrop-filter: blur(16px)`.
*   **Corners:** Use `xl` (1.5rem) for main cards to keep the vibe modern and "Spotify-soft."

### Inputs & Fields
*   **Style:** `surface_container_lowest` background. No bottom line.
*   **States:** On focus, the ghost border becomes a `1px` solid `primary_container` with a subtle outer glow.
*   **Sarcastic Helper Text:** Use `label-sm` in `on_surface_variant`. (e.g., "Enter a real date, unless you've mastered time travel.")

### Expiry Alerts (The "Urgency" Module)
*   **Expiry Warning:** A card using `error_container` as a subtle background glow. 
*   **Typography:** The "Days Left" should be `headline-lg` in `error` to trigger immediate lizard-brain attention.

---

## 6. Do’s and Don'ts

### Do:
*   **Do** use asymmetrical layouts. Let a photo of a vegetable break the container edge.
*   **Do** use the "Neon Glow" sparingly. If everything glows, nothing is important.
*   **Do** use `16 (5.5rem)` vertical spacing between major sections to let the design breathe.

### Don't:
*   **Don't** use pure white (#FFFFFF). Use `primary` (#f4fff4) for high-contrast text; it has a slight mint tint that feels more "tech."
*   **Don't** use 1px solid grey dividers. Use a `3 (1rem)` gap of empty space instead.
*   **Don't** use standard "Success" icons. Use custom neon-line weight icons that match the `outline` tokens.

---

## 7. Signature Interaction Pattern
When a user successfully logs a "Zero-Waste" action, the screen should not just show a checkmark. The `primary_container` color should "pulse" from the center of the action point, momentarily illuminating the glass layers beneath it before settling back into the deep charcoal base. This is the "Digital Soul" of the system.