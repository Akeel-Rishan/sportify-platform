# Typography and font delivery

The English foundation uses Manrope for interface text and numerals. The local Latin WOFF2 subset is variable upright at weights 400–800. The stylesheet uses `font-display: swap` and system fallbacks. System font coverage, including Nirmala UI on Windows when available, supports Unicode user-entered names and addresses. Synthetic styling is disabled.

| Subset        | Source                                                                                   | SHA-256                                                            |
| ------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Manrope Latin | [Google Fonts v23](https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSg.woff2) | `8c2def024c1bf31aacf3624ae3c4d701269b4ec3dc765c04830839f0d36b2d9e` |

Manrope is distributed with its [SIL Open Font License 1.1 notice](../../apps/web/public/fonts/Manrope-OFL.txt). Google Fonts was used to obtain the checked-in copy. The build and browser load the bundled asset locally.

Use the shared display, title, lead, body and small-text roles. Body is 1 rem with at least 1.65 line height. Allow native controls and labels to grow. Use `numeric` for right-aligned tabular values. Check long English labels and mixed-script user values when changing typography.
