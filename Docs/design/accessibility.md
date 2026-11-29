# Foundation accessibility

The foundation targets WCAG 2.2 AA for its implemented examples. Start with a proper heading hierarchy, a skip link, English document language and a visible focus ring. Use native labels and controls, and connect errors and hints to their input. Use both text and color for feedback. Test long English labels and Unicode user data at narrow widths and with enlarged text.

Primary controls have a 44 px minimum height and can grow. Compact controls have a 40 px minimum height. The modal uses the browser's dialog top layer. Keyboard focus moves into the modal on open and returns to the trigger on close. Page content behind the modal is inert. Escape closes the examples. Long modal content and wide tabular content have their own scroll surface. The spinner and input border transition respect reduced motion.

Automated evidence includes native markup tests, contrast-ratio thresholds against the semantic color pairs and axe scans of representative rendered states. Use real browser testing for focus movement, Escape, form feedback and layout. See the [test procedure](../development/testing.md#step-15-web-foundation) and [verification record](step15-verification.md).

Screen-reader output, cross-browser behavior and touch interactions on physical devices are pre-production release gates. Automated scans support manual verification. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Native dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
