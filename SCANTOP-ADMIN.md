# Scantop staff workspace

The storefront is at [/products](https://scantop-it.pages.dev/products). Bookmark [/admin](https://scantop-it.pages.dev/admin) on a trusted device. The site footer also links to **Sign In**. A first-time user can sign in by email, then choose **Change password** using the key icon. Returning users can use **Forgot password?** from the sign-in screen. Supabase verifies the recovery link or code before the new password is submitted. The site asks for at least 12 characters. Set the same minimum in Supabase Auth for server enforcement.

To enable recovery codes, verify a dedicated sending subdomain with the mail provider. In Supabase Auth, configure custom SMTP with tracking disabled, then copy [the recovery template](supabase/templates/recovery.html) into Emails → Reset password. The default template sends links only. A user can choose **I received a code** after requesting a reset. Test a fresh code, an expired code and the fallback link in separate requests. Keep the SMTP credential out of the repository, browser bundle and logs.

In **Products → Preview checkout**, switch between USD and ZiG and payment options using sample data. This isolated preview never places orders. Checkout adapts the supplied 21st.dev checkout-block by preetsuthar17 and credit-card-form by rahil1202. The animated card shows the payment choice and order total. Paynow hosts the payment form and receives payment credentials.

## Before handing over

1. In Supabase Authentication → URL Configuration, set the Site URL to the production origin and allow the exact redirect `https://scantop-it.pages.dev/admin`. Use the actual domain if it changes. Do not allow arbitrary preview domains.
2. Configure a production SMTP sender for Supabase Auth and verify delivery to both owners. Keep email verification enabled. The default sender restricts recipients. Keep the standard magic-link template. Open each link in a trusted browser and sign out after use. The tab holds an access token for the session. Request a fresh link when it expires.
3. Owner permissions are pre-authorised in the private database. No login emails are sent by a permission change. A verified address must also appear in the team list. If a shared sales mailbox is used as owner, anyone reading that inbox can obtain owner access. Prefer a named client owner before staff onboarding. To rotate owners, a database administrator should confirm the replacement works before removing the former owner from shop.team.
4. Under **Team**, grant each person only the permissions they need. Test revocation while the employee is signed in. Permissions are checked again on every server operation. Sign out on shared machines.
5. Check **Quotes** for incoming messages. Website submissions are stored here. There is no email notification service. Agree who will review new entries and how long personal information and backups will be retained. Existing orders retain the original name, SKU and price for each line.

| Role | Responsibilities |
| --- | --- |
| Owner | Publish, set live prices, archive, restore, manage permissions and use all staff tools |
| Catalogue editor | Create and edit drafts, duplicate existing items and upload product photos |
| Stock controller | Record physical counts, set thresholds and review count history |
| Sales | Assign enquiries, log notes, arrange follow-ups, cancel pending orders and confirm collection |
| Cashier | Look up orders and record payments received in person |

## Manage products

- The 36 imported listings are quote-only until the owner verifies each one. Counts start unknown. Never infer prices or stock from historic marketing copy.
- Save a draft with a unique SKU. Choose **Stock**, open the listing and enter the full physical count including reserved units. Give a reason for every adjustment.
- Open the draft, verify the brand, type, description, specifications and image. For checkout select **Buy online**, set independent USD and ZiG unit prices, tick verification and publish. A zero count disables purchase. An existing quote-only product can be counted before switching its selling method.
- An owner can archive an item to hide it and restore it as a draft. Permanent deletion requires a hold and is blocked for counted items or those with order or quotation history. Uploaded product photographs are public, including uploads for drafts. Remove orphaned media through Storage only after checking every reference.
- Customers see changes on a fresh catalogue load. In-app requests can reuse data for 30 seconds. A stale price or quantity is rejected at checkout. Reopen an item after a conflicting staff edit.

## Orders and payments

The cart and quote list are independent. Collection is at Belvedere Square, Harare. Confirm this location and the reservation periods with the client before taking orders. Staff should verify actual payment before recording a receipt and verify the customer and order reference before handover.

- Collection reservations last 24 hours. Online holds last 30 minutes. Unpaid holds are released by a scheduled job every minute. Paid items stay reserved until collection, which deducts the physical count. Cancelling a pending order releases the hold.
- Paynow is optional per currency. Obtain currency-specific integration credentials and verify the merchant settlement currency. Set `PAYNOW_USD_ID` and `PAYNOW_USD_KEY` or `PAYNOW_ZIG_ID` and `PAYNOW_ZIG_KEY` as Supabase Edge Function secrets only. Test on a separate project with the provider in test mode before setting either pair in production. Set `SHOP_ORIGIN` to the exact HTTPS storefront origin without a trailing slash when changing domains.
- Test success, cancellation, retry, provider downtime and late confirmation for each enabled currency. Only a verified callback and provider status check can confirm an online payment. A browser return or customer screenshot is insufficient. Review `reconcile` orders manually against provider records. Never release goods twice. Refunds and exceptions are handled outside this workspace.
- If something fails, inspect Supabase Edge Function logs and the staff activity history. Avoid putting customer details in bug reports. Pausing online payments requires removing the affected credentials after pending payments settle. Switch items back to quote-only to stop new orders.

## Architecture and verification

```mermaid
flowchart TD
  A[Customer] --> B[React storefront]
  B --> C[Published catalogue RPC]
  B --> D[Store Edge Function]
  D --> E[Order and enquiry RPC]
  D <--> F[Paynow]
  G[Staff] --> H[Supabase Auth]
  H --> I[Authorised staff RPC]
  C --> J[(Postgres)]
  I --> J
  E --> J
  J --> K[Reservation expiry]
```

Apply both migrations in order on an isolated Supabase project. Set the owner allowlist in shop.team separately. Deploy the store function using the repository configuration. Its gateway accepts public customer traffic and provider callbacks. It checks requests and signatures in the handler. Keep service keys server-side. Set both public Vite overrides for a test project, otherwise the client uses the production Supabase defaults. Use an isolated project for test orders. Never run destructive database resets against production.

Run `npm ci`, `npm test` and `npm run build`. Run `supabase/tests/store.sql` as database owner on the migrated test database. It rolls back its fixtures. Also exercise mobile and desktop signed-in views, a restricted staff account, photo upload, both checkout methods and request submission in the browser. Verify redirects and SMTP independently.

The public catalogue and authorised workspace use full snapshots. Local filtering is O(n) for n products with bounded fields. The ID and slug maps cost O(n) to build and average O(1) per lookup. Checkout sorts k lines in O(k log k) for consistent lock ordering, then uses indexed product lookups. The current JSON line accumulator can copy O(k²) data and the server caps k at 40. Switch the staff inbox and orders to cursor pagination as their histories grow. The original static discovery data still needs a rebuild for sitemap changes.
