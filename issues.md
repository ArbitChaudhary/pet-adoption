## Overall assessment

**The backend is not safe for public production use in its current state.** The most serious weaknesses allow self-registration as an administrator, account takeover through exposed reset codes, and creation of fraudulent payment records.

Reviewed all source files, routes, models, and project configuration. Also ran a TypeScript check, npm dependency audit, and offline model-validation checks.

**No project files were changed.** No live database operations, emails, or payments were triggered.

---

## Critical security vulnerabilities

### 1. Anyone can register as an administrator

Registration passes the entire request body to `User.create()`. The user schema accepts both `role` and `isVerified`, without restricting them to server-controlled values.

A registration request can therefore create an already-verified administrator account. Login subsequently signs the stored administrator role into the JWT.

**Impact:** Access to admin-protected functionality, including modifying/deleting pets, blogs, and team members, and reading administrative data.

**Evidence:** `users.controller.ts:33-52`, `user.model.ts:19-31`, `auth.controller.ts:33-38`.

The acceptance of administrator and verification fields was confirmed through offline model validation.

### 2. Public user listing exposes password-reset codes

`GET /api/v1/users` requires no authentication. Its query excludes only `password`, leaving these fields exposed:

- Email, phone number, and user ID.
- Role and verification status.
- Verification codes and expiration times.
- **Password-reset codes and expiration times.**

An attacker could request a password reset for an account, retrieve its code from this public endpoint, and submit it to the password-reset handler. **No code guessing or mailbox access is necessary.**

The authenticated profile endpoint similarly exposes these fields for any supplied user ID, without checking ownership.

**Impact:** Account takeover, including administrator accounts, and disclosure of personal information.

**Evidence:** `user.route.ts:20`, `users.controller.ts:7-27`, `auth.controller.ts:67-120`, `auth.controller.ts:45-53`.

### 3. Unauthenticated clients can create supposedly paid orders

The order-creation endpoint is public and saves the submitted body directly. The schema accepts client-controlled `paymentStatus`, `paymentIntentId`, `paymentMethod`, `status`, `totalAmount`, and `userId`.

Consequently, someone can create an order marked paid without a successful Stripe payment. Analytics trusts the stored payment status.

**Impact:** Forged payment records, impersonated orders, corrupted revenue reports, and potentially unpaid fulfillment if staff trust those records.

**Evidence:** `orders.route.ts:13-17`, `orders.controller.ts:115-120`, `order.model.ts:44-56`, `analytics.controller.ts:7-18`.

Offline validation also confirmed that an order with an empty item list, negative total, arbitrary status, and `"paid"` payment status passes schema validation.

---

## High-priority security weaknesses

### 4. Checkout prices are controlled by the client

Stripe line-item amounts come from submitted `item.price`, not the stored pet price. Submitted totals are also saved without reconciliation.

Changing `totalAmount` alone does not determine the Stripe charge—the important vulnerability is that **each submitted item price controls its charge**.

**Impact:** Underpayment, inconsistent receipts and revenue records, and bypassing intended pricing/discount rules.

**Evidence:** `orders.controller.ts:37-88`.

### 5. Order details and status changes are public

Neither order retrieval by ID nor status updates requires authentication.

- Anyone possessing an order ID can read the customer's name, email, phone, and address.
- Anyone possessing that ID can change its status.
- Status values and allowed transitions are not validated.

**Impact:** Personal-data exposure and unauthorized order manipulation.

This requires obtaining an order ID; MongoDB ObjectIds should not be treated as trivially enumerable, but they are also not authorization controls.

**Evidence:** `orders.route.ts:15-16`, `orders.controller.ts:126-158`.

### 6. Checkout handling can corrupt adoption availability

There are several interacting problems:

- Pet updates use `forEach(async ...)`, so checkout does not wait for reservation results.
- An unavailable pet does not reliably stop order/session creation.
- Errors inside those callbacks escape the surrounding `try/catch`.
- Multiple callbacks can attempt to send responses.
- Failure recovery releases any matching adopted pet, without verifying that this checkout reserved it.
- The reservation query checks `isAdopted`, but ignores `isAvailable`.

**Impact:** Conflicting checkouts, inventory manipulation, lost reservations, and runtime errors.

The individual `findOneAndUpdate()` operation is atomic. The weakness is the surrounding unawaited workflow and missing reservation ownership—not MongoDB allowing both atomic updates to succeed.

**Evidence:** `orders.controller.ts:44-64`, `orders.controller.ts:91-109`.

### 7. Wishlist operations do not enforce ownership

Authentication is present, but the handlers trust supplied user IDs and wishlist IDs rather than tying operations to `req.id`.

A logged-in user can:

- Add items to another user's wishlist.
- Read another user's wishlist.
- Delete another user's wishlist items.

**Evidence:** `wishlist.route.ts:11-13`, `wishlist-controller.ts:6-50`.

### 8. Customer emails are broadcast to unauthenticated sockets

Socket.IO connections have no authentication. On payment completion, `io.emit()` broadcasts the customer's email to every connected client.

**Impact:** Real-time disclosure of customer identities and purchasing activity.

**Evidence:** `index.ts:37-42`, `index.ts:55-60`, `webhook.controller.ts:40-46`.

### 9. Authentication and recovery endpoints lack abuse controls

No application-level rate limits, resend cooldowns, or failed-code attempt limits were found.

Additionally:

- OTPs use `Math.random()`, which is not cryptographically secure.
- Codes remain valid for one hour.
- Codes are stored in plaintext.
- Passwords have no minimum-strength policy.
- Different login/reset responses disclose whether accounts exist.
- Repeated requests can consume email quota and invalidate previously sent codes.

**Impact:** Password guessing, recovery-code guessing, account enumeration, and email abuse.

The exposed reset-code vulnerability above is more immediate than brute force.

**Evidence:** `generate-opt.ts:1-4`, `user.route.ts:21-29`, `auth.controller.ts:67-120`, `user.model.ts:21-31`.

### 10. JWTs remain usable after logout and password changes

Access tokens last 30 days. Logout only returns a success response. Password changes do not revoke existing tokens, and administrator authorization trusts the role embedded in the token without checking current account state.

**Impact:** A stolen token can continue working after logout or password reset; a previously issued administrator token can retain privileges after a role change.

**Evidence:** `auth.controller.ts:33-36`, `auth.controller.ts:59-64`, `auth.controller.ts:117-145`, `authenticate.ts:29-56`.

---

## Payment and reliability defects

### 11. Failed/expired checkout cleanup leaves contradictory pet state

Checkout sets `isAdopted: true` and `isAvailable: false`. Expiration and asynchronous-payment-failure handlers restore only `isAvailable`.

The pet becomes “available” while still marked adopted:

- The available-pets endpoint can return it.
- Checkout's reservation condition rejects it.
- Analytics excludes it from available counts.

Cleanup also lacks reservation ownership checks, so stale events can affect a pet's newer state.

**Evidence:** `orders.controller.ts:47-53`, `webhook.controller.ts:52-98`, `pet.controller.ts:33-36`.

### 12. Webhook error handling is broken

- Signature verification executes **outside** the intended `try/catch`; that block is empty.
- If the webhook secret is absent, the handler sends no response.
- Database-error handlers send `500` but execution can continue to the final `200` response.
- Some JSON parsing occurs outside the processing error handler.

**Impact:** Hung requests, inappropriate error responses, repeated Stripe deliveries, and headers-already-sent errors.

**Important:** A missing secret does **not** cause this implementation to process unsigned events—the event-processing block is skipped. This is an availability/configuration bug, not a demonstrated signature bypass.

**Evidence:** `webhook.controller.ts:11-26`, `webhook.controller.ts:32-107`.

### 13. Payment processing lacks idempotency and reconciliation

There is no processed-event tracking or guarded transition into a paid state. Repeated completion events create duplicate notifications.

The implementation also lacks:

- An outbound checkout idempotency key.
- A stored checkout-session reference for reliable reconciliation.
- Verification of charged amount/currency against authoritative order values.
- Transactional coordination of order, reservation, and notification changes.
- A recovery process for failed webhook delivery or partially completed checkout creation.

**Impact:** Duplicate sessions/notifications, stale reservations, and inconsistent payment records.

Webhook retries do **not** themselves double-charge customers here; the webhook contains no charging operation.

**Evidence:** `orders.controller.ts:64-89`, `webhook.controller.ts:27-49`, `order.model.ts:44-58`.

### 14. The TypeScript check fails

The compiler reports:

> TS2454: Variable `startDate` is used before being assigned.

**Evidence:** `analytics.controller.ts:145`.

Although the editor reported no diagnostics, the command-line compiler exited with code `2`.

---

## Other security and improvement findings

| Finding                                     | Why it matters                                                                                                                                                                                                                                                           | Evidence                                                                              |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| **Password hashes returned to clients**     | Registration, login, and verification return full user documents. Registration also returns its verification code, undermining email verification independently of the public listing.                                                                                   | `users.controller.ts:48-52`, `users.controller.ts:120-125`, `auth.controller.ts:38`   |
| **Unvalidated MongoDB filter inputs**       | Email fields are passed into queries without requiring strings. Offline casting confirmed that an email query operator survives. This can alter account-selection queries; it does not automatically bypass bcrypt.                                                      | `auth.controller.ts:9-15`, `auth.controller.ts:68-73`                                 |
| **Unbounded and expensive searches**        | User-controlled regex patterns, uncapped pagination, and unrestricted offsets permit expensive database work. `limit=0` removes the MongoDB result limit. Exact regex DoS impact depends on database behavior and data.                                                  | `users.controller.ts:9-26`, `pet.controller.ts:6-21`, `blog.controller.ts:6-19`       |
| **Public business analytics**               | Revenue, adoption counts, and order timeseries are publicly readable despite an unused admin-middleware import.                                                                                                                                                          | `analytics.route.ts:1-11`                                                             |
| **Insufficient model/update validation**    | Models lack several numeric, length, and state constraints. Admin update handlers accept whole request bodies without field allowlists or `runValidators`.                                                                                                               | `pet.model.ts:23-45`, `pet.controller.ts:65-73`, `blog.controller.ts:62-64`           |
| **Raw errors exposed**                      | Returning database and provider error objects can disclose rejected values and implementation details. Invalid IDs and validation failures frequently become `500` responses.                                                                                            | `users.controller.ts:53-54`, `orders.controller.ts:110-111`                           |
| **Database startup is not readiness-gated** | The application starts listening without awaiting a successful connection, and connection failures are swallowed. No readiness endpoint or graceful shutdown is present.                                                                                                 | `index.ts:31-34`, `db.ts:6-14`, `index.ts:62-64`                                      |
| **Data consistency and performance gaps**   | Wishlists have no compound uniqueness constraint; several lists are unpaginated; query-specific indexes are largely absent; pet deletion can leave dangling references.                                                                                                  | `wishlist-model.ts:8-18`, `notification.controller.ts:4-7`, `pet.controller.ts:79-87` |
| **Analytics inconsistencies**               | Summary revenue counts paid orders, while timeseries amounts include unpaid orders. Local-time date construction is mixed with UTC grouping, creating timezone-boundary risks.                                                                                           | `analytics.controller.ts:7-18`, `analytics.controller.ts:66-158`                      |
| **Deployment configuration is incomplete**  | The build only type-checks because `noEmit` is enabled; start runs TypeScript directly without a declared Node runtime requirement. Worker configuration lacks the Node compatibility/entrypoint setup shown by this server architecture. Vercel configuration is empty. | `package.json`, `tsconfig.json`, `wrangler.toml`, `vercel.json`                       |
| **Testing and maintenance gaps**            | No automated tests or CI configuration were found. Documentation is only a title. There is an unused checkout handler that never responds on success, an unused second socket server, and an empty verification model.                                                   | `package.json`, `README.md`, unused checkout, second socket server, empty model       |

---

## Dependency audit

The npm audit reported **37 affected package entries**:

| Critical | High | Moderate | Low |
| -------: | ---: | -------: | --: |
|        1 |    9 |       25 |   2 |

These are dependency-tree findings, **not 37 independently proven application exploits**.

Notable affected dependencies:

- **`fast-xml-parser` 5.2.5:** critical entity-handling advisory, inherited through AWS dependencies. No application-level AWS usage was found, so reachability is unproven.
- **`mongoose` 9.1.1:** filter-sanitization and update-casting advisories.
- **`nodemailer` 7.0.12:** multiple advisories, including address-parser DoS. Several others require options this application does not expose.
- **Socket.IO dependencies:** connection-exhaustion, parser-memory-exhaustion, and WebSocket DoS advisories. These deserve particular attention because the socket server is public.
- Additional development-tool vulnerabilities were reported separately in the dependency tree.

**Evidence:** Dependency declarations, resolved dependency tree.

---

## Priority order

1. **Prevent administrator self-registration and stop exposing authentication secrets.**
2. **Secure order routes and make payment status/prices server-controlled.**
3. **Correct reservation, rollback, and webhook state handling.**
4. **Enforce resource ownership and authenticate socket connections.**
5. **Address dependency advisories, authentication abuse controls, and token revocation.**
6. **Resolve the compiler failure and add regression tests before deployment.**

This review does not establish the security of the deployed infrastructure, database permissions, TLS configuration, secrets, or frontend rendering. Wildcard CORS is present, but it alone does not prove CSRF in this bearer-token design; the confirmed authorization and data-exposure flaws above are the immediate concerns.

Created 3 todos
