# Design System Specification: The Empathetic Authority
 
This design system is engineered to provide a sanctuary of clarity for patients, caregivers, and medical professionals navigating the complexities of brain tumor diagnosis and treatment. We move beyond the "clinical" to the "human," utilizing an editorial layout style that prioritizes cognitive ease and emotional steadiness.
 
## 1. Overview & Creative North Star: "The Clinical Sanctuary"
 
The Creative North Star for this system is **The Clinical Sanctuary**. 
 
In high-stakes medical contexts, users are often experiencing cognitive overload. To combat this, we move away from "dashboard" layouts and toward a "High-End Editorial" experience. We break the template look through **intentional asymmetry**—offsetting text blocks and using generous, purposeful white space to guide the eye. 
 
Instead of overwhelming the user with a grid of boxes, we use **Soft Minimalism**. Elements are layered like fine sheets of paper, utilizing tonal depth rather than rigid lines. This creates an environment that feels authoritative yet gentle, professional yet deeply empathetic.
 
---
 
## 2. Color & Surface Philosophy
 
The palette is rooted in deep, trust-inducing blues (`primary`) and stabilized by soft, atmospheric neutrals. 
 
### The "No-Line" Rule
To maintain a calming, non-clinical atmosphere, **1px solid borders are prohibited for sectioning.** 
*   **Method:** Define boundaries solely through background shifts. For example, a `surface-container-low` section should sit directly on a `surface` background. 
*   **The Transition:** Use the change in value to signal a new content area. This reduces visual noise and creates a smoother reading experience.
 
### Surface Hierarchy & Nesting
Treat the UI as a physical stack of materials. 
*   **Base Layer:** `surface` (#f7fafc) or `surface-container-lowest` (#ffffff).
*   **Elevated Content:** Use `surface-container` (#e7eff3) for secondary information.
*   **Deep Nesting:** For interactive modules or sidebars, use `surface-container-high` (#dfeaef) to "lift" the content closer to the user.
 
### Glass & Gradient (The Polish)
To avoid a "flat" feel, apply subtle gradients to primary actions.
*   **CTAs:** A linear gradient from `primary` (#485f84) to `primary_dim` (#3c5377) adds a tactile, premium quality.
*   **Glassmorphism:** For floating navigation or modal overlays, use `surface` at 80% opacity with a `20px` backdrop-blur. This allows the calming colors of the background to bleed through, softening the interface.
 
---
 
## 3. Typography: Editorial Clarity
 
We utilize two distinct sans-serifs to balance modern efficiency with approachable warmth.
 
*   **Display & Headlines (Manrope):** Chosen for its geometric purity and modern proportions.
    *   `display-lg` (3.5rem): Reserved for hero moments where empathy meets expertise.
    *   `headline-md` (1.75rem): Used for section headers to provide a clear, confident roadmap.
*   **Body & Labels (Public Sans):** A neutral, highly legible face designed for long-form reading under stress.
    *   `body-lg` (1rem): The workhorse for medical explanations. Ensure a line-height of 1.6 for maximum readability.
    *   `title-sm` (1rem): Bolded for sub-headers within articles to allow for easy scanning.
 
---
 
## 4. Elevation & Depth: Tonal Layering
 
Traditional shadows and borders create "visual clutter" that can be distracting to stressed users. We use **Tonal Layering**.
 
*   **The Layering Principle:** Place a `surface-container-lowest` card on top of a `surface-container-low` background. The slight shift in brightness creates a "soft lift" that feels more natural than a drop shadow.
*   **Ambient Shadows:** If a card must float (e.g., a critical notification), use a shadow tinted with the `on_surface` color: `rgba(40, 52, 57, 0.06)` with a 32px blur and 8px offset. It should look like a soft glow, not a hard shadow.
*   **The "Ghost Border" Fallback:** If a boundary is required for accessibility, use `outline_variant` (#a7b4ba) at **15% opacity**. It should be felt, not seen.
 
---
 
## 5. Components
 
### Buttons: The Weighted Action
*   **Primary:** Gradient of `primary` to `primary_dim`. Roundedness: `md` (0.75rem). No border.
*   **Secondary:** `secondary_container` background with `on_secondary_container` text.
*   **Tertiary:** Text-only using `primary`, with a `surface-container-low` hover state.
 
### Cards & Lists: The No-Divider Rule
*   **Cards:** Forbid divider lines within cards. Separate the header from the body using a vertical spacing of `1.5rem` (`xl`).
*   **Lists:** Use a slight background tint (`surface-container-lowest`) for alternating rows or simply use increased vertical white space. 
 
### Specialty Component: The "Safe-Path" Progress Tracker
For patients navigating treatment steps, use a vertical, non-linear progress tracker. 
*   **Style:** Use `tertiary_fixed_dim` for "upcoming" steps and `primary` for "active" steps. Use `9999px` (full) roundedness for a soft, pill-shaped aesthetic.
 
### Input Fields
*   **Base:** `surface_container_low`. 
*   **Focus:** Transition to `surface_container_lowest` with a 2px `primary` ghost border (20% opacity). High contrast for the cursor and text is mandatory (`on_surface`).
 
---
 
## 6. Do’s and Don’ts
 
### Do:
*   **DO** use asymmetric layouts. Align a headline to the left but push the body text 1/4th to the right to create white space that "breathes."
*   **DO** use `error` (#9f403d) sparingly. In a medical context, red can cause panic. Use `error_container` (#fe8983) for a softer warning.
*   **DO** ensure all text on `primary` uses `on_primary` (#f6f7ff) to maintain AAA accessibility standards.
 
### Don’t:
*   **DON'T** use 100% black text. Always use `on_background` (#283439) to reduce eye strain.
*   **DON'T** use sharp corners. Use the `md` (0.75rem) or `lg` (1rem) roundedness tokens to maintain a "gentle" hand-feel.
*   **DON'T** use "Standard Blue" (#0000FF). Always stick to the custom `primary` and `secondary` tokens which are muted for a calming effect.
 
---
 
## 7. Design Tokens Summary
 
| Token | Value | Role |
| :--- | :--- | :--- |
| `primary` | #485f84 | Trust, Authority, Action |
| `secondary` | #2c6485 | Supportive Information |
| `surface` | #f7fafc | The Sanctuary (Background) |
| `surface-container-high` | #dfeaef | Nested clarity layers |
| `radius-md` | 0.75rem | Standard component softness |
| `radius-xl` | 1.5rem | Container/Section softness |
| `display-lg` | 3.5rem / Manrope | High-impact empathy |
| `body-lg` | 1.0rem / Public Sans | High-readability information |