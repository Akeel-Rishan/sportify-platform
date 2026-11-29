# English content and business formatting

D-40 makes English the only language for application-authored interface text, notifications, email and system messages. Set the document language to `en`. Write clear copy near the component that uses it. Group reusable English copy only when it is shared. The foundation uses `/` and the development gallery uses `/foundation`.

The earlier three-language Step 15 prototype and preference design are superseded. The web foundation uses fixed English HTML independently of request language or old prototype cookies. Keep existing authentication and tenant cache boundaries on their owning surfaces. [Owner decision](../planning/decision-register.md#d-40--english-only-product-and-interface)

Allow Unicode in names, addresses and other user-entered text. Keep existing validation, render entered text through React's text escaping, and allow long values to wrap. Treat identifiers as opaque strings. Use stable error codes and safe English copy.

Use the [formatting helpers](../../apps/web/src/lib/formatting.ts) with explicit currency and time-zone values from the business context. Money uses decimal strings and quantities accept decimal strings or bigint so values avoid a floating-point conversion. Calendar-only schedule dates preserve their calendar day. Date-time instants require an explicit display time zone. The tests include LKR, USD, JPY, UTC and Asia/Colombo.
