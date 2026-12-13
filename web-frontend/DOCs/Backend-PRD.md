# First Aid Kit Platform — Specification and Delivery Plan

**Status, 2026-11-27:** phases 0 to 3 of 9 are built, plus the WhatsApp ordering pilot (§2, §11). This document says what the platform is, how it is built, and in what order the rest is delivered. The reason behind each choice, the shortcuts that are only interim, and the questions still open are recorded in [`DECISIONS.md`](DECISIONS.md). When a decision changes, add an entry there and update this file.

Sections: 1 Purpose · 2 Current state · 3 Tech stack · 4 Architecture · 5 Data model · 6 State machines · 7 Access model · 8 Channels · 9 Operations · 10 Extensibility · 11 Delivery plan · 12 Testing

## 1. Purpose and scope

A first-aid-kit service: customers get kits configured to their needs, use them, refill them, and are reminded when something runs low or expires.

| Topic | Scope |
|---|---|
| Customers | Businesses (multiple sites, roles, GST invoices, credit terms) **and** households, in one account model |
| Channels | WhatsApp bot, web storefront, admin dashboard. Mobile app later, so the backend is API-first |
| Payments | Online (UPI, cards) through Razorpay, B2B invoice on credit terms, cash on delivery, subscriptions |
| Market | India: INR, GST, UPI; times shown in IST |

What a customer can do once everything is built:

1. **Order a kit**: a standard kit type, a customised one, or a bespoke one quoted from stated requirements.
2. **Use the kit**: scan its QR code, read item guidance, mark items used.
3. **Refill**: request from the chat or the web, pay, confirm the restock when it arrives.
4. **Be reminded**: low stock, expiry and order updates over WhatsApp, with recorded consent.
5. **Manage**: sites, team members and roles, orders, invoices, subscriptions.

## 2. Current state

### Built (phases 0 to 3 and the ordering pilot)

| Area | What exists |
|---|---|
| Platform | FastAPI on PostgreSQL 16 with Alembic migrations; Procrastinate job queue stored in Postgres; separate worker process; an outbox that turns domain events into worker jobs; `structlog` JSON logs; optional Sentry; an audit log every admin mutation writes to; CORS for the admin app; GitHub Actions CI for the API (ruff, mypy, import-linter, pytest, `alembic check`) and the web app (typecheck, lint, build); Render blueprint |
| `catalog` | `product`, `product_content` (guidance per locale), `kit_type`, `kit_template`, `kit_spec`, `kit_spec_line`, `price_list`, `price`; staff add products, publish standard kits and new versions of them, and price both (taxes included) |
| `identity` | `account`, `site`, `address`, `tax_registration` (GSTIN), `user`, `membership` with optional site scope, `consent`; staff accounts with a password and an authenticator; access and refresh tokens; web sign-in through WhatsApp |
| `kits` | `kit`, `kit_qr_token` (rotatable), `kit_slot`, `lot`, `stock_location` including the warehouse, append-only `stock_movement`, `stock_balance`, `refill_request` (the need), `kit_audit` (physical counts) |
| `ordering` | `kit_requirement` (a new-kit request from the chat), `customer_order`, `order_line`, `order_event`: priced orders for new kits and refills, cash on delivery, with an approval step above a manager's limit |
| `fulfilment` | `shipment`, `shipment_line`: packing from the warehouse earliest expiry first, dispatch, delivery; new kits commissioned at packing and live at delivery; refills into the kit at Confirm Restock |
| WhatsApp | Durable inbox; conversation router on the services: scan sessions, paged dashboard, item guidance, mark used, refill request and a priced refill order, confirm restock, history, alert consent, opt-out, ordering a kit at its price, `orders` (status, approval, cancelling), and `LOGIN-<code>` to sign in on the web. Order updates (confirmed, sent, delivered, cancelled, waiting for approval) from the outbox inside the 24-hour window. A phone that belongs to a known person acts with their memberships |
| HTTP | `GET /k/<token>` QR redirect; `/api/v1/auth/*` (staff login, refresh, logout, sign-in through WhatsApp); `/api/v1/me` (with the person's orders); `/api/v1/admin/*` (queues, orders and shipments, accounts, kits, catalog and prices, warehouse, audit log) |
| Admin web app | `apps/web`, Next.js: sign in, queues, orders (approve, pack, send, deliver, confirm refills, cancel), accounts (sites, people, kits, orders, managers' order limit), kits (contents, QR code, settings, physical count), catalog with prices, warehouse, audit log. Talks to the API through a typed client generated from its OpenAPI schema (`packages/api-client`) |
| Data | Seed: seven kit types, the warehouse, the default price list, and one household kit `HOME01` with four items; outside production, sample prices for those items and the home kit. `python -m app.commission` gives a tester a stocked kit of their own and, with `--phone`, makes them its owner. `python -m app.staff` creates staff accounts |
| Tests | 169 API tests over the bot loop, ordering, orders and shipments, the outbox, identity and sign-in, services, inbox, webhook, admin API and commissioning; the web app type-checks, lints and builds in CI |

What a person can do today, from a phone: open a kit with its code, browse its items and guidance, mark an item used, request a refill and order it at its price (cash on delivery), confirm a restock, order a new kit at its price by answering five questions, see their orders and cancel one before it is packed, and sign in on the web by sending a code. A phone that staff have added to an account gets that account's rights: it can change members-only kits and see a business kit's history; a manager can order refills within the account's limit, and an owner or admin approves orders above it in the chat. Staff, in the admin app: create accounts, sites and GSTINs; add people with roles; set a manager's order limit; commission kits from standard kits and print their QR codes; rotate a QR code; record a physical count; price products and standard kits; receive deliveries into the warehouse; confirm kit requests into orders and order refills for a customer; approve, pack, send, deliver and cancel orders; read the audit log.

### Not built

The tax split (GST) and invoices; online payments; quotes; per-account price lists; partial shipments, failed deliveries and returns; business-initiated WhatsApp messages outside the 24-hour window (Meta templates); scheduled low-stock and expiry alerts; subscriptions; the web storefront and the customer account area; the mobile app. See §11 for the order.

## 3. Tech stack

### Backend
| Concern | Choice | Status |
|---|---|---|
| Runtime | Python 3.12, managed with `uv` (lockfile) | built |
| Web framework | FastAPI + Pydantic v2, settings via `pydantic-settings` | built |
| ORM / migrations | SQLAlchemy 2.0 with typed `Mapped[]`, **synchronous**; Alembic | built |
| Database | PostgreSQL 16, `psycopg` 3 | built |
| Jobs and scheduler | Procrastinate (queue tables in Postgres, no Redis), version pinned exactly | built |
| Outbound HTTP | `httpx` | built |
| Auth | Customers: sign in on the web by sending a code from WhatsApp → short-lived JWT (PyJWT, HS256) + rotating single-use refresh tokens. Staff: email + password (Argon2) + TOTP (`pyotp`). The shared `STAFF_PASSWORD` stays as a break-glass login | built |
| Payments | Razorpay (Orders, Payment Links, mandates, webhooks) behind a `PaymentProvider` port | Phase 4 |
| File storage | S3-compatible bucket behind a `Storage` port, for product images and invoice PDFs. QR images are generated on request, so none is needed yet | Phase 4 |
| Errors / logs | Sentry + `structlog` | built |
| Quality | `pytest`, `ruff` (lint and format), `mypy`, `import-linter` | built |

### Frontend
| Concern | Choice | Status |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript in `apps/web`; today the `(admin)` route group, later `(store)` and `(account)` beside it | built (admin) |
| UI | Tailwind CSS 4 + shadcn/ui (base-ui) | built |
| Data / forms | TanStack Query; plain controlled forms | built |
| API client | `packages/api-client`: `openapi-typescript` types generated from the API's committed `openapi.json`, wrapped in `openapi-fetch`; the mobile app will reuse it | built |
| Package manager | `pnpm` workspaces (root `pnpm-workspace.yaml`) | built |

### Infrastructure
| Concern | Choice |
|---|---|
| Local dev | Postgres on Aiven's free plan through `DATABASE_URL` (D-055), or in a container (`podman compose` or `docker compose`, same file); tests always use a local Postgres; API, worker and web run natively (`uv run python -m app.dev`, `pnpm dev`) |
| Hosting | Render: API web service + worker + managed Postgres (`render.yaml`, Singapore). Vercel for `apps/web` with `NEXT_PUBLIC_API_URL` pointing at the API |
| CI | GitHub Actions on every push and pull request: an `api` job and a `web` job |
| Source | `github.com/ayushmishra90/Med-Kit`; one branch per phase, merged into `main` by pull request |

### Repo layout
```
docs/SPEC.md  docs/DECISIONS.md
apps/api/            pyproject.toml, uv.lock, alembic/, app/, tests/
apps/web/            Next.js admin (src/app, src/components, src/lib)
packages/api-client/ openapi.json, generated src/schema.d.ts, src/index.ts
pnpm-workspace.yaml  package.json  docker-compose.yml  render.yaml  .github/workflows/ci.yml
```

## 4. Architecture

A **modular monolith**: one deployable API, split into domain modules with enforced boundaries.

```
apps/api/app/
  main.py  dev.py  worker.py  seed.py  commission.py  staff.py  openapi.py  doctor.py
  platform/            config, db, ids (UUIDv7), actor, errors, clock, logging, jobs, audit, outbox, money
  identity/ catalog/ kits/ ordering/ fulfilment/     built: models.py  service.py  (policy.py; identity: auth.py)
  billing/ subscriptions/ notifications/               later phases
  channels/whatsapp/   webhook, inbox, conversation (routing), screens (rendering), notifications (order updates), links, client
  api/                 auth.py (who is calling), public.py (QR redirect),
                       v1/auth.py, v1/me.py, v1/admin/ (queues, orders, accounts, kits, catalog, warehouse, audit)
```

| Module | Owns |
|---|---|
| `platform` | settings, DB session and `transaction()`, ids, `Actor`, `DomainError`, clock, logging, job queue, audit log, the outbox, money formatting |
| `identity` | accounts, sites, addresses, GST registrations, people, memberships, consents; passwords, authenticator codes, access and refresh tokens; web sign-in through WhatsApp |
| `catalog` | products, localised guidance content, kit types, templates, specs, prices; later tax rates and per-account price lists |
| `kits` | kit instances, QR tokens, slots (target levels), lots, the warehouse, stock ledger and balances, picking from the warehouse, refill requests, physical audits |
| `ordering` | kit requirements, orders and order lines (refills and new kits), their status history, approval; later quotes, carts (a draft order) and tax calculation |
| `billing` | invoices, credit notes, payments, allocations, refunds, credit accounts, provider webhook inbox |
| `fulfilment` | shipments, lot allocation (first-expiry-first-out), delivery, restocking kits from shipments; later carrier adapters and returns |
| `subscriptions` | plans, subscriptions, cycles |
| `notifications` | template registry, notification outbox, consent checks, channel senders |
| `channels/whatsapp` | webhook inbox, conversation state, rendering, pagination, order updates from the outbox. **No business logic** |
| `api` | thin routers; `api/auth.py` turns a bearer token or the shared password into an actor |

### Rules
1. **One service layer for every channel.** A module's public surface is its `service.py`. WhatsApp, HTTP routes and the future mobile app call the same functions.
2. **Authorisation inside services.** Every service call takes an `Actor` and checks `policy.py` itself. Actors: `Scanner(phone, kit_id, user?)` for a phone that scanned a kit, `Caller(phone, user?)` for a phone that has not, `User(id, phone, memberships)` for a signed-in person on the web, `Staff(name, user_id?)`, `System`. The `user` on a scanner or caller is the known person behind the phone, with their memberships; channels never check permissions.
3. **Services never commit.** They take the caller's `Session`; the channel owns the transaction (`inbox.process_inbound` for WhatsApp, `with transaction() as db:` in routes).
4. **Services return frozen dataclass views**, never ORM objects, to channels. Errors are `DomainError` subclasses, mapped to HTTP statuses in `main.py` and to chat replies in `conversation.py`.
5. **Dependencies point one way:** `platform ← identity ← catalog ← kits ← ordering ← fulfilment ← (billing / subscriptions, later)`; `channels` and `api` sit on top. Enforced by `import-linter` (`uv run lint-imports`).
6. **Inbox for everything external coming in.** Webhooks are verified, stored, acknowledged, then processed by the worker; a row is marked done only on success. Built for WhatsApp; Razorpay follows in Phase 4.
7. **Reactions go through an outbox** (built in Phase 3, D-062): `outbox.emit(db, "order.confirmed", …)` writes the event in the same transaction as the change; the worker hands it to the handlers registered for its kind (`@outbox.handles`), which live in the channels, and retries a failing one with growing waits.
8. **Ports for providers:** `PaymentProvider`, `ShippingProvider`, `MessageChannel`, `Storage`. Meta is the first adapter; Razorpay next.
9. **Every admin mutation is audited.** The service that makes the change calls `platform.audit.record` in the same transaction.

### Conventions
- UUIDv7 primary keys generated in the app (`Mapped[UuidPk]`); human-readable numbers (`requirement_no`, `order_no`, `invoice_no`) are separate columns.
- Timestamps are `timestamptz` in UTC. "Today" for expiry and displayed times use `DISPLAY_TIMEZONE` (IST) through `platform/clock.py`.
- Money is `bigint` paise; `platform/money.format_inr` writes it the Indian way (₹1,23,456.50). Prices include taxes (D-056).
- Statuses and kinds are text with a CHECK constraint built by `one_of(...)`, not Postgres enums, so a new state is a data migration rather than a type change.
- The HTTP API is versioned under `/api/v1`; its OpenAPI schema is exported with `python -m app.openapi` and committed to `packages/api-client/openapi.json`, from which the TypeScript client is generated.
- Autogenerated migrations get a manual review: Alembic has mis-ordered the `kit_template` ↔ `kit_spec` circular foreign key and the drop order before (migration `0004`), and writes CRLF files on Windows.

## 5. Data model

Five ideas carry the design:
- **Catalog is separate from stock.** A `product` is described once; kits hold quantities of it.
- **One bill-of-materials table (`kit_spec`)** serves standard, customer-customised and bespoke kits.
- **A kit is a stock location.** One append-only ledger covers the warehouse and every kit, so "which kits hold batch X" and expiry tracking come for free.
- **Orders are untyped; lines are typed.** One order can contain a new kit, refill items and a service fee.
- **Item status is derived, never stored.** "Low", "expired" and "refill pending" are computed from balances and open requests on every read.

Tables marked **built** exist today; the rest name the phase that adds them.

### identity
| Table | Key columns / constraints | Status |
|---|---|---|
| `account` | `type` (household/business), name, status, `manager_order_limit_paise` (a manager's order above it waits for approval; null: no limit). A household is an account with one owner and one site, so B2B and B2C share one model | built |
| `site` | account, name | built |
| `address` | account, `site_id` NULL, kind (site/billing/delivery), line1, line2, city, GST `state_code`, pincode, country. A site has at most one `site` address | built |
| `tax_registration` | account, `gstin` UNIQUE, legal name, `state_code` (the GSTIN's first two digits). One per state, so an account may hold several | built |
| `user` | `phone_e164` UNIQUE NULL (customers), `email` UNIQUE NULL (staff), name, locale, `staff_role` NULL (admin/ops), `password_hash`, `totp_secret`, status, `last_login_at` | built |
| `membership` | user, account, `role` (owner/admin/manager/finance/member); UNIQUE(user, account). `membership_site` rows limit a role to some of the account's sites; none means every site | built |
| `web_login` | `code` UNIQUE, phone, user, `expires_at`, `consumed_at`: a browser sign-in waiting for its code to arrive from WhatsApp | built |
| `refresh_token` | user, `token_hash` UNIQUE, `expires_at`, `revoked_at`; using one issues a new one and retires it | built |
| `consent` | phone, channel, purpose (transactional/kit_alerts/marketing), status, evidence; UNIQUE(phone, channel, purpose) | built |

### catalog
| Table | Key columns / constraints | Status |
|---|---|---|
| `product` | `sku` UNIQUE, name, kind (medicine/consumable/equipment/container/service), `stock_unit`, `pack_size`, `hsn_code`, tax class, `drug_schedule`, `tracks_lot`, `min_shelf_life_days`, `attributes` JSONB | built |
| `product_content` | product, locale, guidance (what it is / when / how / who / warnings / storage), version; UNIQUE(product, locale) | built |
| `kit_type` | lookup: home, office, factory, school, vehicle, travel, sports. A new type is a new row | built |
| `kit_template` | slug, kit type, name, description, `current_spec_id`, `compliance_standard` | built |
| `kit_spec` | `template_id` NULL, `account_id` NULL, `derived_from_spec_id`, origin (standard/customised/bespoke), version, status (draft/published/archived). **Immutable once published**; a template's versions count up | built |
| `kit_spec_line` | spec, product, `par_qty` (target), `reorder_at_qty`, mandatory; UNIQUE(spec, product) | built |
| `price_list` | `code` UNIQUE, name. One list, `default`; per-account lists for contract pricing in Phase 7 | built |
| `price` | price list, product XOR kit spec (CHECK), `unit_price_paise` > 0 (per stock unit, or per kit), taxes included, `valid_from`, `valid_to`. Partial UNIQUE: one current price per (list, product) and per (list, spec). A new version of a standard kit copies its price | built |
| `tax_rate` | tax class, `rate_bp`, valid from/to. Rates are dated data, never code | Phase 4 |

Standard kit = spec with no account. Customised kit = account-owned spec derived from a standard one. Bespoke kit = account-owned spec with no template.

### kits
| Table | Key columns / constraints | Status |
|---|---|---|
| `kit` | account, site, spec, name, location note, status (building/in_transit/active/retired/lost), `scan_policy` (open/members_only), `legacy_code` UNIQUE NULL | built |
| `kit_qr_token` | `token` UNIQUE (26 characters of Crockford base32, 130 bits, case-insensitive), kit, `revoked_at`. Rotating a kit's code revokes the old one | built |
| `kit_slot` | kit, product, `par_qty`, `reorder_at_qty`; UNIQUE(kit, product). Copied from the spec by `commission_kit`, so one kit can later diverge | built |
| `lot` | product, `batch_no`, `expiry_date` (month-end when only month/year is printed), manufacturer, `mrp_paise`; UNIQUE(product, batch_no) | built |
| `stock_location` | kind (warehouse/kit/quarantine), `kit_id` UNIQUE NULL. One warehouse row, created by the seed or on first use | built |
| `stock_movement` | **append-only** (a DB trigger refuses UPDATE and DELETE): location, product, lot, `qty_delta`, reason (receive/ship/restock/use/discard_expired/adjust/return), reference, actor, `idempotency_key` UNIQUE | built |
| `stock_balance` | (location, product, lot) UNIQUE, `qty` CHECK ≥ 0; updated under a row lock in `kits.service._post_movement`, the only place stock changes | built |
| `refill_request` | kit, product, requester, status (§6). The need; the order line that orders it points back at it. **Partial UNIQUE(kit, product) WHERE status IN (open, approved, ordered, shipped)** | built |
| `kit_audit` / `kit_audit_line` | a physical recount: kit, who counted, note; per product the recorded and counted quantities and the delta. Deltas are posted as `adjust` movements | built |

Stock rules: expired lots do not count as on hand and are never consumed; usage takes the earliest-expiring lot first; posting a movement whose `idempotency_key` already exists is a no-op. Everything sent leaves the warehouse when its shipment is packed: picking takes unexpired batches with the product's minimum shelf life left, earliest expiry first, and posts `ship` movements (refused, naming every shortfall, if the stock is not there); a cancelled packed shipment posts `return` movements. A new kit's stock is posted into it (`restock`) when its shipment is delivered; a refill's when the customer confirms it is in the kit. Commissioning a kit "as full" from the admin posts `restock` movements straight into it with an invented batch per tracked product. Refill quantity at order time is `ceil((par − on_hand) / pack_size)` packs, at least one.

### ordering
| Table | Key columns / constraints | Status |
|---|---|---|
| `kit_requirement` | `requirement_no` UNIQUE (shown as `REQ-1001`), channel (whatsapp/web/staff), phone, `user_id` NULL, `account_id` NULL and `site_id` NULL (set when the phone belongs to a person with one account and it has one site, or when staff confirm), `kit_type`, `template_id` NULL (the standard kit of that type when ordered), quantity, `unit_price_paise` NULL (the price per kit shown in the chat), `contact_name`, `delivery_address`, notes, status, `staff_note`, `idempotency_key` UNIQUE. Confirming it creates its order (D-059). Headcount, hazards, compliance standard and budget join it with the B2B intake in Phase 7 | built |
| `quote` / `quote_line` | `quote_no`, requirement, revises, `valid_until`, status (draft/sent/accepted/rejected/expired/superseded) | Phase 7 |
| `customer_order` | `order_no` UNIQUE (shown as `ORD-5001`), account, delivery `site_id`, `requirement_id` UNIQUE NULL, `placed_by_user_id`, channel, origin (checkout/refill/requirement/subscription/quote), `payment_method` (online/cod/credit; `cod` only so far), status (§6), `contact_phone`, `contact_name`, `delivery_address` (text), `total_paise`, note, `staff_note`, `idempotency_key` UNIQUE. Named so because ORDER is an SQL keyword (D-057) | built |
| `order_line` | `line_type` (kit/item/service/fee), spec (kit) or product (item), `target_kit_id` (set = refill), `refill_request_id`, qty (stock units, or kits), copies of name, unit, `unit_price_paise`, `line_total_paise`. HSN, tax rate and CGST/SGST/IGST join with invoices in Phase 4 | built |
| `order_event` | status history: from, to, actor, note | built |

Bespoke flow: requirement → staff draft a bespoke spec → quote → acceptance publishes the spec and creates the order.

### platform, billing, fulfilment, subscriptions, notifications
| Table | Key columns / constraints | Status |
|---|---|---|
| `audit_log` | actor kind and reference, action (`kit.commissioned`, `member.added`, …), entity type and id, data JSONB, created at. Written by the service in the same transaction as the change | built |
| `shipment` / `shipment_line` | `shipment_no` (shown as `SHP-7001`), order, status (§6), carrier, tracking no, packed/dispatched/delivered/cancelled times; lines carry order line, product, **lot**, qty, target kit (a refilled kit, or a kit built for the order) and `restocked_at` (when the units went into the kit) | built |
| `outbox_event` | kind, payload JSONB, status (pending/done/failed), attempts, `available_at`, result, last error (D-062) | built |
| `invoice` / `invoice_line` | `invoice_no` gapless per financial-year series (assigned under lock at issue), GSTIN and place-of-supply snapshots, `due_date`, balance, status. Issued invoices are never edited | Phase 4 |
| `credit_note` | correction against an invoice | Phase 4 |
| `payment` / `payment_allocation` / `refund` | provider ids UNIQUE; allocations link payments to invoices (kind: payment/tds/writeoff) | Phase 4 |
| `provider_event` | provider, `event_id` UNIQUE, payload, processed_at (payment webhook inbox) | Phase 4 |
| `message_template` | key, provider template name, language, category, approval status | Phase 6 |
| `notification` | recipient, template, params, `dedupe_key` UNIQUE, status including `suppressed_no_consent` | Phase 6 |
| `credit_account` | account UNIQUE, credit limit, terms days, status (active/on_hold) | Phase 7 |
| `plan` / `subscription` / `subscription_cycle` | cycle UNIQUE(subscription, period_start) makes the scheduler idempotent; each cycle generates a normal order | Phase 8 |

### WhatsApp (built)
| Table | Key columns / constraints |
|---|---|
| `wa_inbound_message` | `wamid` PK, phone, payload, status (received/done/failed), attempts, last error. The row is locked while it is handled, so there is no separate "processing" state |
| `wa_message_status` | delivery receipts for messages we sent: `wamid`, status (sent/delivered/read/failed), payload; UNIQUE(wamid, status) |
| `wa_conversation` | phone PK, scanned kit, scan expiry, last inbound at; `flow`, `flow_step`, `flow_data` JSONB hold the open question of an order and the answers so far. No page cursor: the page offset travels in the reply ID |

## 6. State machines

Refill, kit requirement, order and shipment are live (orders and shipments in the subset marked); the others arrive with their phases.

```
Refill (built):
           open → approved → ordered → shipped → fulfilled ;  open → ordered (a manager orders it)
           open → rejected | cancelled | expired ;  approved → cancelled ;  ordered → approved (its order was cancelled)
           households start at approved, so an approved request must be cancellable
           ordered   = on an order
           shipped   = its shipment was dispatched
           fulfilled = stock posted into the kit, by the customer's "Confirm Restock" or by staff

Kit requirement (built):
           open → confirmed → delivered ;  open | confirmed → cancelled
           confirmed = staff called the customer; its priced order exists (D-059)
           delivered / cancelled = its order was fulfilled / cancelled
           Phase 7 puts a quote between open and confirmed

Order:     draft → awaiting_payment (online) | awaiting_approval (over a manager's limit) | confirmed (COD, credit within limit)
           awaiting_payment → confirmed | expired ;  awaiting_approval → confirmed | cancelled
           confirmed → processing → fulfilled → closed ;  processing → confirmed (its packed shipments were cancelled)
           cancel: customers before packing, staff before the first dispatch
           built in Phase 3: awaiting_approval, confirmed, processing (packing started), fulfilled (every line delivered), cancelled

Payment:   created → authorized → captured → partially_refunded → refunded ;  created/authorized → failed | expired
           (moved only by signature-verified webhooks plus a reconciliation poll; never backwards)
COD:       pending_collection → collected → remitted | refused
Invoice:   draft → issued → partially_paid → paid   (overdue is derived; corrections by credit note)

Shipment:  pending → allocated → packed → dispatched → in_transit → out_for_delivery → delivered
           delivered → restocked (refill) | commissioned (new kit)   ← stock enters the kit here
           dispatched… → delivery_failed → rto → returned_to_stock
           built in Phase 3: packed (stock picked) → dispatched → delivered ;  packed → cancelled (stock returned)
           a new kit's stock enters it at delivery; a refill's at Confirm Restock, per shipment line (`restocked_at`);
           a dispatched shipment whose refills are all put away counts as delivered

Subscription: pending_mandate → active ⇄ paused ;  active → past_due → active | halted ;  any → cancelled
```

## 7. Access model

Holding the QR code and belonging to the account are separate grants. A kit on an office wall must work for any employee in an emergency, but only authorised people may spend money.

| Capability | Scanner (valid QR, any phone) | Member | Manager (site-scoped) | Admin / owner | Finance |
|---|---|---|---|---|---|
| View contents and usage guidance | yes, never gated | yes | yes | yes | – |
| Mark used | yes if `scan_policy=open`; rate-limited, logged | yes | yes | yes | – |
| Flag a refill need | yes (creates an `open` request only) | yes | yes | yes | – |
| See prices, history, other kits | no | own sites | own sites | all | invoices |
| Approve / place a refill order | no | no | yes, within limit | yes | – |
| Pay / order on credit | no | no | optional | yes | pays invoices |
| Audit, revert usage, rotate QR | no | no | yes | yes | – |

- A scan binds (phone, kit) for 12 hours; every slot and request lookup is scoped to that kit, so an ID taken from another kit's menu is "not found".
- On WhatsApp the sender's number is already verified by Meta, so it authenticates as the person with that phone. No OTP in chat. A phone staff have added to an account carries that membership into every scan.
- A **Caller** is any verified WhatsApp number with no kit scanned. It may order a kit and sign in on the web, and nothing else.
- `scan_policy` defaults to `open`; `members_only` gates stock changes, never the guidance.
- Managers see usage events without the scanner's phone number by default (health-adjacent employee data).
- Staff roles (`admin`, `ops`) are separate from account roles; a customer's token never opens the admin.

**Today** the Scanner, Member and Manager columns are enforced for viewing, marking used, flagging refills, ordering them, history, audits and QR rotation (`kits/policy.py`, `ordering/policy.py`, `identity/policy.py`): a member's phone changes a members-only kit and sees a business kit's history; a household kit's history is also shown to its scanners, and anyone who may change a household kit's stock may order its refills; at a business, owners and admins order, managers order within `account.manager_order_limit_paise` and above it an owner or admin approves (D-061); members and strangers only flag. An order is visible to the person it is for and to the account's people who cover its site. Audits and QR rotation take an owner, admin or manager, or staff. The finance role's meaning arrives with invoices (Phase 4).

## 8. Channels

### 8.1 QR codes and kit codes
- A printed QR encodes `<PUBLIC_BASE_URL>/k/<token>`; `GET /k/<token>` redirects to `https://wa.me/<number>?text=KIT-<token>`. Going through our domain keeps printed stickers valid if the WhatsApp number changes, and later lets the link deep-link into the mobile app. While `PUBLIC_BASE_URL` is blank the QR holds the WhatsApp link directly.
- Tokens are rotatable: the admin's "Rotate code" revokes the current one and issues a new one to print; a revoked token no longer opens the kit.
- Short legacy codes such as `KIT-HOME01` keep working through `kit.legacy_code`. `python -m app.commission` gives a pilot tester a kit with such a code.
- The text `KIT-<code>` (case-insensitive; dash or space optional) is the single entry point into a kit. The admin shows and downloads each kit's QR image.

### 8.2 WhatsApp bot (built)

**Processing path.** Meta → `POST /webhook`: verify the `X-Hub-Signature-256` HMAC with `APP_SECRET`, insert each message into `wa_inbound_message` (`ON CONFLICT DO NOTHING` on the message ID), commit, enqueue a job, answer 200. The worker runs `inbox.process_inbound`: lock the row, call `conversation.handle_incoming_message`, mark the row `done`, commit, all in one transaction. Delivery receipts go to `wa_message_status`. Before routing, the phone is looked up: if it belongs to a known person, their memberships ride on the actor.

**Text messages** (matched after lower-casing and dropping punctuation)
| Text | Behaviour |
|---|---|
| `KIT-<code>` | Resolve the QR token or legacy code, start a 12-hour scan session, abandon any order in progress, show the dashboard. Unknown code: ask to scan again |
| `LOGIN-<code>` | Complete a web sign-in that showed this code: the browser becomes this phone's person. Unknown, used or expired code: say so |
| `hi`, `hello`, `hey`, `menu`, `start` | Abandon any order in progress; re-show the dashboard if a session is active, otherwise the welcome message with an "Order a kit" button |
| `order`, `book`, `buy`, `new kit`, `order a kit`, … | Start ordering a kit |
| `orders`, `my orders`, `status`, `track`, … | The phone's recent orders, with those waiting for its approval first |
| `cancel`, `exit`, `quit` | Abandon the order in progress |
| `stop`, `unsubscribe` | Withdraw alert consent |
| anything else while an order is in progress | The answer to the open question (quantity, name or address) |
| anything else | "Sorry, I didn't understand that" with a hint |
| non-text, non-interactive | Explained as unsupported |

**Screens are interactive messages, routed by reply ID.** `conversation.py` registers handlers with `@on_selection("exact_id")` and `@on_prefix("prefix_")`; an exact match wins, then the longest prefix. `@needs_kit` supplies the `Scanner` or asks for a re-scan. Unknown or malformed IDs get a fallback reply.

| Reply ID | Meaning |
|---|---|
| `item_<slot>` / `kitpage_<offset>` | item detail / dashboard page |
| `mark_used_<slot>` | take one unit ("Used 1 more" repeats it) |
| `action_refill`, `refillpage_<offset>`, `refillitem_<slot>`, `request_refill_<slot>`, `refill_all_low` | refill menu and request (one item, or everything low or out) |
| `refill_place` | order the kit's requested refills, cash on delivery |
| `action_restock`, `restocked_<request>` | confirm a sent refill is in the kit |
| `action_history`, `back_to_kit` | history / dashboard |
| `consent_yes`, `consent_no` | alert consent answer |
| `action_order`, `ordertype_<kit type>`, `orderqty_<1|2|more>`, `order_confirm`, `order_cancel` | ordering a kit |
| `orders_list`, `orderinfo_<order>`, `orderapprove_<order>`, `orderreject_<order>`, `ordercancel_<order>` | orders: list, detail, approve or reject one over a manager's limit, cancel one before packing |

**Screens.** `screens.py` renders views into messages and owns WhatsApp's limits: 10 list rows, 24-character row titles, 72-character row descriptions, 3 buttons. Every list of items goes through `paginate`.

| Screen | Content |
|---|---|
| Welcome | For a phone with no kit scanned: how to start, "Order a kit" and "My orders" buttons |
| Kit dashboard | One row per item with its level (ok / low / out), paged; actions for refill, history, Confirm Restock when a refill is on its way, and Order a New Kit |
| Item detail | Quantity on hand, expired quantity, earliest expiry, refill status and the guidance text; buttons to mark used and request a refill |
| Refill menu | Items with their stock, paged, and "All low items" when any are low or out; picking one creates the request |
| Refill summary | After a request, for someone who may order: every requested item with its quantity (whole packs to full) and price, the total, a note when it is over the manager's limit; Place order / Add an item / Back to Kit. Others are told the kit's managers and our team have been told; an unpriced item means our team will call |
| Order placed | The order's reference, total and delivery address, or that it waits for the owner's approval |
| Restock menu | Refills in a dispatched or delivered shipment, not yet put away; tapping one posts the units sent (batch by batch) into the kit |
| Orders | Recent orders with total and status, and orders waiting for this phone's approval; an order's detail lists its lines, total, address and whether it has been sent, with Approve / Reject, or Cancel order, where allowed |
| History | Recent usage and refill events, times in IST (household kits, and business kits for members) |
| Consent | Asked once, after a phone's first refill request |
| Kit type menu | One row per kit type, with the standard kit's price; starts an order |
| Quantity prompt | Buttons for 1, 2 or "more than 2" (then a number as text, up to 50), with the price each |
| Order summary | Quantity, kit type, name and address, and the total, with Confirm order / Cancel buttons; says staff will call and payment is cash on delivery |
| Order received | The request's reference (`REQ-1001`), its total, and what happens next |
| Signed in | Confirms the web sign-in by name, or says the code is no longer valid |

**Guarantees and limits**
- Order updates come from the outbox (D-062): confirmed (when staff or an approver did it), waiting for your approval (to owners and admins), sent, delivered, cancelled. They are sent only inside the 24-hour window, never to the person who just made the change, and never to a phone that said no to updates; otherwise the event records that it was held for a template (Phase 6).
- A message is applied at most once. A crash rolls the transaction back and the job retries, up to 6 attempts with exponential backoff (about six minutes in all). A message that still fails stays `failed`; nothing replays it yet.
- A stored message that waited more than 2 minutes without a job (the API died between storing and enqueueing) is re-enqueued by the inbox's orphan sweep.
- Outbound sends are not transactional: a retried message may re-send its replies.
- Replies are session messages inside the 24-hour window the customer opens by messaging first. Business-initiated messages need Meta-approved templates and consent (Phase 6).
- Mark used is rate-limited to 30 units per phone per kit per hour. Using the last unit warns; further use is refused.
- Household refill requests start at `approved`, business ones at `open`. A second request for an item that already has one in progress is refused and told the current status.
- An order in progress lives on the conversation row and is forgotten after 6 hours without an answer. Confirming is idempotent on the confirming message's ID. An order from a phone with one account is filed under that account.
- A web sign-in code is good for 10 minutes and hands its tokens over once.

**Planned WhatsApp flows.** Mark used with a quantity (WhatsApp Flows); paying for a refill or a kit by Razorpay link, or on account (Phase 4); a link to the storefront for customising a kit (Phase 5); low-stock, expiry and order notifications outside the 24-hour window through templates (Phase 6).

### 8.3 Web storefront and customer account (Phase 5)
Browse kit types → kit detail → customise (add or remove items, quantities; mandatory items locked) → cart → checkout (sign in through WhatsApp, address, GSTIN optional, payment method) → account area: kits and stock, orders, invoices, subscriptions, team and sites. A "tell us your requirements" form feeds `kit_requirement`. The sign-in and `/api/v1/me` it needs exist already.

### 8.4 Admin web app (built)
`apps/web`, served at port 3000 in development. Every page is a client component that calls the API with the staff member's bearer token; tokens live in the browser's local storage and the access token is refreshed before it expires. Signing in needs a staff account (`python -m app.staff create`), a password and an authenticator code.

| Page | What it does |
|---|---|
| `/login` | Staff sign-in |
| `/` Queues | Kit requests (confirm at the agreed price, which creates the order; cancel) and refill requests (approve, reject, cancel; order a kit's refills for the customer) |
| `/orders` | Orders by status, with account, origin, total |
| `/orders/[id]` | Lines, total, history and shipments; approve, pack a shipment, send it (carrier, tracking), mark it delivered, confirm refills in the kits, cancel a packed shipment or the order |
| `/accounts` | List and create accounts, with GSTIN and a first site and address |
| `/accounts/[id]` | Sites (add, with address), people (add by WhatsApp number with a role and optional sites, remove), kits (list, commission from a standard kit, members-only or open, recorded as full), the managers' order limit, the account's orders |
| `/kits` | Every kit with its account, site, item counts, policy and status |
| `/kits/[id]` | Contents with stock levels and expiry; QR image, download and rotate; settings (name, policy, status, location); physical count with history |
| `/catalog` | Products (add, price) and standard kits (publish, publish a new version, price) |
| `/warehouse` | Stock on hand; receive a delivery |
| `/audit-log` | Who changed what |

**Staff API** behind it, all under `/api/v1/admin` and audited:

| Endpoint | Effect |
|---|---|
| `GET /accounts`, `POST /accounts`, `GET /accounts/{id}` | list, create (optionally with GSTIN, first site and address), detail with sites and people |
| `POST /accounts/{id}/sites`, `PUT …/sites/{site}/address` | add a site; set a site's name and address |
| `PUT /accounts/{id}/order-limit` | the total above which a manager's order waits for approval (null: none) |
| `POST /accounts/{id}/members`, `DELETE …/members/{membership}` | add or re-role a person by phone, optionally limited to sites; remove |
| `GET /kits`, `POST /kits`, `GET /kits/{id}`, `PATCH /kits/{id}` | list (optionally by account), commission from a template (optionally recorded as full), detail with stock and QR, settings |
| `POST /kits/{id}/qr/rotate`, `GET /kits/{id}/qr.png` | retire and reissue the code; the image to print |
| `POST /kits/{id}/audits`, `GET /kits/{id}/audits` | record a physical count; past counts |
| `GET /kit-types`, `GET /products`, `POST /products`, `GET /templates`, `POST /templates`, `POST /templates/{id}/specs` | catalog |
| `PUT /products/{id}/price`, `PUT /templates/{id}/price` | price per stock unit, or per kit, taxes included |
| `GET /warehouse/stock`, `POST /warehouse/receive` | stock on hand; receive a delivery (idempotent on a client key) |
| `GET /kit-requirements`, `POST …/{id}/confirm` (price, account, site), `…/cancel` | the kit request queue; confirming returns the new order |
| `GET /refill-requests`, `POST …/{id}/approve`, `…/reject`, `…/cancel` | the refill queue |
| `POST /kits/{id}/refill-order` | order the kit's requested refills for the customer |
| `GET /orders` (status, account), `GET /orders/{id}` (with events and shipments), `POST …/{id}/approve`, `…/cancel` | orders |
| `POST /orders/{id}/shipments`, `POST /shipments/{id}/dispatch`, `…/deliver`, `…/restock`, `…/cancel` | pack (earliest expiry first), send, deliver, confirm refills in the kits, cancel while packed |
| `GET /audit-log` | most recent changes |

**Sign-in and the customer side** (`/api/v1/auth/*`, `/api/v1/me`): `POST /auth/staff/login` (email, password, TOTP) → tokens; `POST /auth/refresh` rotates a refresh token; `POST /auth/logout` revokes it; `POST /auth/whatsapp/start` → a code and a `wa.me` link that pre-fills `LOGIN-<code>`; `GET /auth/whatsapp/status/{code}` → `pending`, or `done` with tokens once the phone has sent the code; `GET /me` → the person, their accounts with roles, the sites they cover, those accounts' kits, and their recent orders.

The older single-file staff page at `/staff` was retired in Phase 3 (D-063).

## 9. Operations

### 9.1 Processes and commands
Three processes in development: the **API** (webhook and HTTP routes; it only records and enqueues), the **worker** (handles messages, sends replies, drains the outbox), and the **admin web app**. Without the worker the bot never answers. `python -m app.dev` runs API and worker and binds to every interface; `pnpm dev` from the repo root runs the admin; `python -m app.doctor` checks `.env`, the database and the Meta credentials; `python -m app.commission --code RAVI01 --name "Ravi Kumar" --phone 9198…` gives a pilot tester a stocked kit and makes them its owner; `python -m app.staff create --email … --name …` creates a staff account and prints its password and authenticator secret once; `python -m app.openapi` exports the schema the TypeScript client is generated from (`pnpm generate`). Postgres runs in a container from `docker-compose.yml`, with `podman compose` or `docker compose`. The full command list is in `CLAUDE.md` and `README.md`.

### 9.2 Configuration
API (`.env` in the repo root, loaded by `platform/config.py`):

| Variable | Purpose |
|---|---|
| `ENV` | `local`, `test` or `production`. Production refuses to start without `APP_SECRET`, `VERIFY_TOKEN`, `WHATSAPP_TOKEN`, `PHONE_NUMBER_ID` and `AUTH_SECRET` |
| `DATABASE_URL` | PostgreSQL DSN |
| `WHATSAPP_TOKEN`, `PHONE_NUMBER_ID`, `GRAPH_API_VERSION` | Meta Cloud API; the version default is `v25.0` |
| `VERIFY_TOKEN` | webhook verification handshake; refused while blank |
| `APP_SECRET` | webhook signature check; may be blank only when `ENV=local` |
| `AUTH_SECRET` | signs access tokens; 32+ random bytes. Falls back to `APP_SECRET`, then to a fixed development string |
| `ACCESS_TOKEN_MINUTES`, `REFRESH_TOKEN_DAYS` | token lifetimes; default 15 minutes and 30 days |
| `ADMIN_ORIGIN` | origin(s) of the admin web app allowed to call the API from a browser; default `http://localhost:3000` |
| `WHATSAPP_DISPLAY_NUMBER` | the number QR and sign-in links point at |
| `WHATSAPP_DRY_RUN` | log outbound messages instead of sending them |
| `PUBLIC_BASE_URL` | our domain for QR redirects; set before printing stickers |
| `STAFF_PASSWORD` | the break-glass shared login for the admin API; blank disables it |
| `DISPLAY_TIMEZONE` | default `Asia/Kolkata` |
| `SENTRY_DSN` | optional error reporting |

Admin web app: `NEXT_PUBLIC_API_URL`, where the API is reachable from the browser; default `http://localhost:8000`.

### 9.3 Security
- Webhook signature verification fails closed outside local development.
- Kit access needs a valid, unrevoked token or legacy code and an unexpired scan session; every lookup is kit-scoped. Membership adds rights; it never removes the scan's.
- Ordering and web sign-in need nothing but a WhatsApp number Meta has verified; a sign-in code is single-use and expires in 10 minutes.
- Staff sign in with a password hashed with Argon2 and a time-based one-time code; access tokens last 15 minutes; refresh tokens are stored hashed, rotate on every use, and a reused one is refused.
- A customer's token is refused by every admin endpoint; the shared `STAFF_PASSWORD` is a break-glass login to blank once staff accounts exist.
- The browser may call the API only from `ADMIN_ORIGIN`.
- The stock ledger cannot be edited or deleted at the database level; every admin mutation leaves an audit row.

### 9.4 Deployment
`render.yaml` defines the API web service (runs `alembic upgrade head` on start), the worker and a Postgres database, with `ENV=production`. Secrets, including `AUTH_SECRET` and `ADMIN_ORIGIN`, are entered in the Render dashboard. From a Render shell: seed once, create the first staff account with `python -m app.staff create`, and commission tester kits. Deploy `apps/web` to Vercel with `NEXT_PUBLIC_API_URL` set to the API's URL and that Vercel URL in the API's `ADMIN_ORIGIN`. Point Meta's webhook at `https://<api-url>/webhook` with the same `VERIFY_TOKEN`, subscribed to the `messages` field. The Meta test number can message at most five tester numbers; a real business number needs Meta business verification.

### 9.5 Verification checklist
1. `podman compose up -d db` (or `docker compose`) → `uv run alembic upgrade head` succeeds on an empty database and `uv run alembic check` reports no drift.
2. `uv run pytest`, `uv run ruff check .`, `uv run mypy` and `uv run lint-imports` pass; `pnpm typecheck`, `pnpm lint` and `pnpm build` pass; all of them in CI.
3. Run API and worker with `WHATSAPP_DRY_RUN=1`; post the sample webhook payload from `CLAUDE.md`; the dashboard payload is logged, the inbox row is `done`, and re-posting the same `id` produces no second reply.
4. Through the webhook: `hi` → Order a kit → type (with its price) → quantity → name → address → Confirm; the request appears under `/api/v1/admin/kit-requirements` with its price; confirming it creates an order and a household account; receive the kit's contents, pack (the kit appears `in_transit`), send, deliver: the kit is active and full, the request `delivered`, and the phone gets the updates; cancelling the request afterwards is refused with 409.
5. Staff: `python -m app.staff create`, sign in at the admin with the authenticator code; a wrong code is refused. Create a business account with a site, add a phone as owner, commission a members-only kit, download its QR. Through the webhook, a stranger's `mark_used` on that kit is refused and the owner's is recorded; the owner sees the kit's history.
6. Web sign-in: `POST /api/v1/auth/whatsapp/start`, send `LOGIN-<code>` from the owner's phone, `status` turns `done` with tokens, `/api/v1/me` lists the account and kit; the same token gets 403 on the admin.
7. Refills: request an item on `HOME01`, see the priced summary, Place order; packing before receiving is refused with 409 naming the item; receive two batches, pack: the earlier-expiring one is picked and the warehouse balance drops; send it, the dashboard shows Confirm Restock, tapping it puts the units in the kit and the order is `fulfilled`. On a business kit with a limit, a manager's order waits; the owner approves it after typing `orders`. A physical count corrects a kit and shows in the audit log.
8. Force a handler exception: the inbox row goes `failed`, is retried, and succeeds once the fault is removed.
9. With `ENV=production` and no `APP_SECRET` or `AUTH_SECRET` the app refuses to start; with them set, an unsigned webhook POST gets 403.
10. Real-phone test against the Meta test number: `KIT-HOME01` → dashboard → item → mark used → refill → Place order → staff pack and send (the phone is told) → Confirm Restock; `order` → a kit request in the admin; `orders` lists both; `LOGIN-<code>` → signed in.

## 10. Extensibility

| Future need | How it is added |
|---|---|
| New kit type | Row in `kit_type` plus a standard kit published in the admin. No code; it appears in the ordering menu at once |
| New product attribute | `product.attributes` JSONB; promote to a column once it is queried |
| New channel (mobile app, another chat app) | New adapter calling the same services; mobile reuses `packages/api-client` and the same sign-in |
| New payment or courier provider | Implement the `PaymentProvider` / `ShippingProvider` port |
| New notification | Row in `message_template` plus an outbox event handler |
| New kind of order line (training session, inspection visit) | New `line_type` value |
| New multi-step chat (a service booking, an audit) | A new `flow` name on the conversation with its own steps and reply-ID prefixes, the way ordering does it |
| New account role or staff role | A value in `platform.actor.ROLES` or `STAFF_ROLES` and a policy rule |
| New language | Row in `product_content` per locale |
| Kit recommendations from requirements | A function in `ordering` over `kit_requirement` → proposed spec |
| Compliance reports (statutory kit contents) | Query over `kit_slot` against the spec's `compliance_standard` |
| Batch recall | Query the ledger: which locations hold lot X |
| Breaking API changes | New `/api/v2` alongside v1; regenerate the client |

## 11. Delivery plan

Each phase ships something usable, and the WhatsApp loop keeps working throughout.

| # | Phase | Ships | Status |
|---|---|---|---|
| 0 | Foundation | Monorepo layout, Postgres + Alembic, reliable inbox-based webhook + worker, tests over the bot loop, CI | built 2026-09-30 |
| 1 | Kit and stock core | Catalog, specs, kits, slots, lots, ledger. WhatsApp loop rebuilt on services: pagination, token QR, scoped access, de-duplicated refill requests, Confirm Restock. Minimal staff screen. Consent capture | built 2026-10-28 |
| 1a | WhatsApp ordering pilot | Order a kit from the chat into `kit_requirement`; staff confirm, deliver, cancel; one stocked kit per tester | built 2026-10-28 |
| 2 | Identity and admin | People, memberships and roles; sign-in (staff: password + authenticator; customers: a code sent from WhatsApp); addresses and GSTINs; warehouse receiving; kit audits; QR rotation; audit log; the Next.js admin | built 2026-10-28 |
| 3 | Orders and fulfilment | Refill orders end to end from WhatsApp and admin with COD; shipments with lot allocation; the outbox; order-update notifications | built 2026-11-27 |
| 4 | Online payments and GST invoicing | Razorpay checkout and payment links, webhooks, refunds, invoice PDFs, credit notes | next |
| 5 | Web storefront | Browse, customise, cart, checkout, customer account | |
| 6 | Proactive notifications | Scheduled low-stock and expiry scans, reminders, consent and dedupe | |
| 7 | B2B | Credit accounts and approvals, site-scoped roles, statements, requirement → quote → order, bulk kit commissioning | |
| 8 | Subscriptions and carriers | Mandates, cycle-generated orders, courier API, mobile-API hardening | |

**Riskiest: Phase 4.** It has the first irreversible external effects (money, legally gapless invoice numbers, GST correctness) and is gated by the licensing and GST questions in `DECISIONS.md`. Subscriptions are second: refill amounts vary, so the schedule stays in our tables and the provider is used for mandate plus charge; a Razorpay mandate spike happens during Phase 4.

### 1a. The WhatsApp pilot (built; DECISIONS D-044)
Goal: a handful of real users open their own kit and book a kit from the chat, so demand is measured before the storefront is built. In the code: `ordering.kit_requirement`, the five-step chat flow (§8.2), the order queue in the admin, and `python -m app.commission` for one stocked kit per tester. Still to do by hand before testers are invited: a public webhook (Render or a tunnel) pointed at by Meta; a permanent Meta System User token; the testers' numbers on the test number (five at most); one `commission` run per tester, with `--phone` so the bot knows them; `PUBLIC_BASE_URL` set before any stickers are printed.

### 2. Identity and admin (built; DECISIONS D-048 to D-054)
- `user`, `membership` with site scope, `address`, `tax_registration`, `audit_log`, `kit_audit`; the `User` actor and membership-aware policies.
- Sign-in: staff by email, password and authenticator; customers by sending `LOGIN-<code>` from WhatsApp, which needs no Meta template. JWT access tokens and rotating refresh tokens.
- The warehouse as the source of every refill; receiving in the admin; QR rotation; physical counts.
- `apps/web` Next.js admin with the pages in §8.4; `packages/api-client` generated from the OpenAPI schema; CI job for the web app.
- Carried forward: Meta business verification and template submission (outside the code, needed for Phase 6); the file-storage bucket (nothing to store yet).

### 3. Orders and fulfilment (built; DECISIONS D-056 to D-063)
- `price_list`, `price`, `customer_order`, `order_line`, `order_event`, `shipment`, `shipment_line`, `outbox_event`; `account.manager_order_limit_paise`; `kit_requirement.unit_price_paise`; refill requests gain `shipped` and lose their dispatch columns (migration `0007`, which turned refills already sent into zero-priced orders with a dispatched shipment).
- A `kit_requirement` is confirmed by creating its priced order, and a household account for a new number; refill requests become order lines. Packing picks the whole order from the warehouse, earliest expiry first, and builds new kits; delivery makes them live; Confirm Restock puts refills in.
- Managers order within the account's limit, owners and admins approve above it in the chat; order status on `/api/v1/me`.
- WhatsApp: refill → priced summary → COD order; `orders` to see, approve or cancel; the kit order shows its price; order updates from the outbox inside the 24-hour window.
- Admin: orders list and detail with shipments; prices in the catalog; the order limit on the account.
- Carried forward: partial shipments, failed deliveries and returns (O-6, Phase 8); updates outside the 24-hour window (templates, Phase 6).

### 4. Online payments and GST invoicing (next)
- Needs first: answers to O-1 (drug licensing) and O-2 (GST on kits), Razorpay test keys, the business GSTIN, and a storage bucket for invoice PDFs.
- `tax_rate`; the tax split on invoice lines; `invoice` / `invoice_line` with gapless numbers per financial year; `credit_note`; `payment`, `payment_allocation`, `refund`; `provider_event` as the Razorpay webhook inbox.
- Razorpay payment links from the chat and checkout for the storefront, behind a `PaymentProvider` port; COD states (`pending_collection → collected`); orders gain `awaiting_payment` and `closed`.

Later phases are scoped when reached; their tables and state machines are already in §5 and §6.

### Prerequisites outside the code
A domain name for QR redirects; Meta business verification and template approval; drug-licence advice; GST advice on kit taxation; a hosting budget; a returns policy. Each is an open item in `DECISIONS.md`.

## 12. Testing

- `tests/conftest.py` sets the test environment **before** importing `app` (settings are read at import), creates and migrates a separate `kit_test` database (override with `TEST_DATABASE_URL`), empties and re-seeds it before every test, and replaces the WhatsApp sender with a captured `sent` list. Nothing reaches Meta.
- Fixtures and helpers: `sample` (IDs of the seeded household kit), `make_kit(...)` (a second kit of any size or account type), `receive(...)` (stock into the warehouse), `deliver(message)` (store and process, as webhook plus worker would), `queue` (in-memory jobs), `api` (TestClient).
- Coverage today: the bot loop end to end; the ordering flow and its edge cases; prices; refill orders from the chat, approval over a manager's limit, cancelling, packing earliest expiry first, new kits from packing to delivery, order updates and the 24-hour window, outbox retries (`test_orders.py`); memberships and what they allow on WhatsApp; web sign-in through WhatsApp, token refresh and logout; staff sign-in with TOTP; the services (ledger, lots, expiry, refills from the warehouse, commissioning, audits, requirements); inbox and retries; webhook signature and dedupe; the admin API for accounts, kits, QR codes, counts, catalog and warehouse; the audit trail.
- The web app is checked by `tsc`, ESLint (Next's rules, including the React compiler's hook rules) and a production build; its behaviour against the API was exercised by hand.
- CI runs the API checks against a Postgres service and the web checks on every push and pull request.
