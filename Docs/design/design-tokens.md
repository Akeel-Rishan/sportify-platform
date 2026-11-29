# Design tokens

SPORTIFY uses a light palette with deep navy for headings and structural surfaces, electric blue for the primary action, and restrained green for positive outcomes. The web token source is [tokens.css](../../apps/web/src/styles/tokens.css). Load it through the App Router's global stylesheet. Reuse its semantic variables in new components.

| Purpose | Tokens |
| --- | --- |
| Canvas and surfaces | `--page`, `--surface`, `--surface-raised`, `--structure`, `--on-structure` |
| Text and boundaries | `--text`, `--text-secondary`, `--text-muted`, `--border`, `--control-border` |
| Actions | `--action`, `--secondary`, `--destructive`, their hover and active variants, and paired text tokens |
| Feedback | Paired success, warning, danger and info surface/text tokens |
| Interaction | `--focus-ring`, `--disabled-text`, `--disabled-surface` |
| Layout | Eight spacing steps from 4 to 64 px, fluid page gutters, 72 rem content width, 33 rem dialog width |
| Shape and elevation | Control, surface and pill radii. Surface and dialog shadows. Skip-link layer and the browser's native dialog top layer |
| Motion | Short transitions and a spinner that stops under reduced motion |

Use the tested foreground/background pairs for controls and feedback. `--control-border` identifies input boundaries. `--border` separates surfaces and table rows. Pair status color with text. The court graphic is decorative and its line colors are reserved for the graphic.

Stack narrow layouts in source order. The foundation introduces two-column layouts at 40 rem where content allows and 52 rem for larger sections. Panels have flexible height and fluid padding. Use logical properties, `minmax(0, …)` in content grids and a labeled scroll container for a wide table.
