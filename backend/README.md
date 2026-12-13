# Kit Assistant — WhatsApp First Aid Kit Bot (MVP)

> This is the `backend/` folder of the BasicKit repo. The marketing website
> lives in [`../web-frontend/`](../web-frontend/); see the
> [root README](../README.md) for how the two fit together. Run every command
> below from inside `backend/`.

A WhatsApp chatbot test of the first-aid kit management flow: scan a kit's QR
code, browse it as a menu, open item details, mark items used, and request
refills — all via WhatsApp's native list and button messages.

This is the **core loop only**: QR scan → Kit Dashboard → Medicine Detail →
Refill / Mark Used. Onboarding, org/site setup, and the Add Extra Item catalog
are intentionally out of scope for this test and use seeded data instead.

## How QR scanning works here

WhatsApp can't scan a QR code inside a chat. Instead:

1. The QR encodes a link like `https://wa.me/<your-number>?text=KIT-HOME01`.
2. The user's camera app opens WhatsApp with that message pre-filled.
3. They tap send — your webhook receives the text `KIT-HOME01`.
4. The bot looks up the kit and replies with an interactive list (the Kit
   Dashboard). Tapping an item or action sends further list/button replies,
   which is how "screens" work in this bot.

You can test all of this without printing anything — just send the kit code
as a plain WhatsApp message to your test number.

## 1. Set up the Meta Cloud API

1. Go to [developers.facebook.com](https://developers.facebook.com) → create
   an app of type **Business**.
2. Add the **WhatsApp** product to the app.
3. On the WhatsApp → API Setup page, note down:
   - a **temporary access token** (24h) — for real use, generate a
     **permanent token** via a System User later
   - the **Phone Number ID** of the test number provided
   - the **test WhatsApp number** itself (used for the QR link, not the API)
4. Under **App Settings → Basic**, note down the **App Secret** — this is
   used to verify incoming webhook requests actually came from Meta (see
   "Security" below). Leave `APP_SECRET` blank locally if you want, but set
   it once deployed.
5. Under **API Setup**, add your own phone number as a tester (Meta test
   numbers can only message a handful of pre-approved numbers until the
   app/business is verified).

## 2. Configure environment variables

Copy `backend/.env.example` to `backend/.env` and fill in:

```
WHATSAPP_TOKEN=<access token from step 1>
PHONE_NUMBER_ID=<phone number id from step 1>
VERIFY_TOKEN=<any string you choose>
WHATSAPP_DISPLAY_NUMBER=<the test number, digits only, with country code>
```

## 3. Install and run locally

```
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

On startup the app seeds `kit.db` (SQLite) with one sample household kit
(code `HOME01`, 4 items) and saves a QR image to `qr_codes/HOME01.png`. The
seed is idempotent, so restarting doesn't duplicate anything. You can also
run it on its own with `python -m app.seed`.

To let Meta reach your local server, expose it with a tunnel (e.g.
`ngrok http 8000`) and use that URL in step 5.

## 4. Deploy to Render (free tier)

1. On [render.com](https://render.com), create a **New Web Service** from
   this GitHub repo.
2. Root directory: `backend` (the repo also holds the website, so Render
   must build from this folder).
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   (the same command is in the `Procfile`).
5. Add the same environment variables from `.env` in the Render dashboard.
6. Deploy. Note the resulting URL, e.g. `https://kit-assistant.onrender.com`.

**Heads up:** Render's free tier has an ephemeral filesystem — `kit.db` can
be wiped on redeploys or when the service spins down from inactivity. That's
fine for a test/demo; if this becomes a real product, move to Postgres
(swap `DATABASE_URL`, the SQLAlchemy models don't need to change) or a
paid Render disk before relying on persisted data.

You don't need to seed the live app by hand: it seeds the sample kit on
every startup, so the demo kit comes back after Render wipes the disk.
Anything else stored in `kit.db` (usage logs, refill requests) is still
lost.

## 5. Point the Meta webhook at your deployment

In the Meta App dashboard → WhatsApp → **Configuration**:

- Callback URL: `https://<your-render-url>/webhook`
- Verify Token: same value as `VERIFY_TOKEN` in your `.env`
- Subscribe to the **messages** webhook field

Meta will call the `GET /webhook` endpoint once to verify, then POST
incoming messages to it.

## 6. Test the flow

From your (tester-approved) phone, message the test WhatsApp number:

```
KIT-HOME01
```

You should get the Kit Dashboard as a list message. Tap an item to see its
detail (what it is / when / how / who / warnings / storage), then use the
buttons to mark it used or request a refill. From the dashboard, "Kit
History" shows recent activity.

## Project structure

Paths are relative to `backend/`.

```
app/
  config.py          env vars
  db.py               SQLAlchemy models + session helper
  whatsapp_client.py  send_text / send_list_message / send_button_message
  handlers.py         conversation logic (the actual "screens")
  main.py             FastAPI webhook (GET verify, POST receive)
  seed.py             sample data + QR generator
qr_codes/             generated QR images (gitignored)
kit.db                SQLite database (gitignored)
requirements.txt      Python dependencies
Procfile              start command for Render / Heroku-style hosts
.env.example          template for .env (gitignored)
```

## Security

- **Webhook signature verification**: every POST to `/webhook` is checked
  against `X-Hub-Signature-256` using `APP_SECRET`, so a random request to
  your webhook URL can't fake a message or trigger a fake "mark as used" /
  refill request. If `APP_SECRET` is blank, verification is skipped (useful
  while developing) — set it before this webhook handles anything real.
- **Message deduplication**: Meta retries webhook delivery if your server
  is slow or returns a non-2xx response. Each inbound WhatsApp message ID
  is recorded in `processed_messages` so a retried delivery doesn't
  double-log a usage event or create a duplicate refill request.

## How this compares to production WhatsApp bots (booking, ordering, etc.)

The core pattern here — webhook receives message → look up conversation
state by phone number → business logic → reply with interactive list/button
messages — is the same one used by delivery, booking, and support bots on
WhatsApp, whether a company builds directly on Meta's Cloud API (like this
project) or through a BSP (Business Solution Provider) such as Twilio,
Gupshup, WATI, or Interakt, which just wrap the same underlying API with a
hosted webhook and a no-code flow builder on top.

Where this MVP still differs from a mature production setup:

- **WhatsApp Flows**: for richer data entry (date/time pickers, quantity
  selectors, multi-field forms), Meta offers a native in-chat form UI called
  Flows, richer than chaining list/button messages. Worth adopting for the
  "Add Extra Item" and refill-quantity steps if this moves past a test.
- **Message templates**: this bot only replies within the 24-hour window a
  user opens by messaging first (scanning the QR / sending the kit code),
  which is why plain session messages work here without pre-approval. Any
  *business-initiated* message outside that window (e.g. "your kit is due
  for a safety check") requires a pre-approved message template.
- **A BSP layer**: companies operating at scale often sit a BSP between
  their backend and Meta for delivery reliability, analytics, and
  live-agent handoff. Not necessary for a test; worth evaluating later.

## Next steps beyond this MVP

- Add the onboarding/org/site/kit-setup flow as chat menus (or a small admin
  web form) so new organizations don't need manual seeding.
- Add the "Add Extra Item" catalog flow.
- Move refill requests into a real fulfillment queue instead of just a DB row.
- Swap SQLite for Postgres before any real usage.
