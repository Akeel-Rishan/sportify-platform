# Component guidelines

Use the primitives in [apps/web/src/components/ui](../../apps/web/src/components/ui). The development gallery at `/foundation` shows English examples with locally handled sample data.

| Component                      | API and use                                                                                                                                                                                               |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button and LinkButton          | Primary, secondary and destructive variants. Standard 44 px or compact 40 px minimum height. Buttons default to `type="button"` and support native disabled and busy states. Use the link for navigation. |
| FormField                      | Takes label, hint, error, required flag and requirement text. Spread the supplied attributes onto a single control. Errors and hints have stable associations.                                            |
| TextInput, TextArea and Select | Native text/password controls, wrapping textarea and native select. Use standard React input attributes.                                                                                                  |
| Checkbox and RadioGroup        | Native choice controls with clickable labels. Use a unique radio name per group, an English legend and stable option values.                                                                              |
| Badge, Alert and Panel         | Badges carry explicit status text. Alerts use info, success, warning or danger and can opt into live announcements when content changes. Panels group related content with headings supplied by the page. |
| Dialog                         | Native modal with a named trigger, title and close action. The trigger regains focus on close. Use short, specific content, with longer content scrolling inside the dialog.                              |
| LoadingIndicator and Skeleton  | One meaningful status message plus optional decorative placeholders. Keep the original label on a busy button.                                                                                            |
| EmptyState and ErrorState      | Give the user context and a safe next action. A retry is a button unless it navigates. Keep focus meaningful after a state replacement.                                                                   |
| Table                          | Provide a caption, column headers and row headers where applicable. Use numeric alignment for money and totals. Scrolling stays within a labeled focusable region.                                        |

Native controls provide keyboard behavior. Visual variants cover hover, focus and active actions, disabled controls, and field-level error states. Use the surrounding heading hierarchy and clear English status text. Bind product UI to real API contracts in its owning step.
