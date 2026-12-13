# BasicKit

BasicKit supplies first-aid kits to Indian institutions and keeps them stocked, in date and inspection-ready through scheduled refills, expiry alerts and compliance reports.

This repository holds two independent apps:

| Folder                           | What it is                                                                                                 | Stack                                   | Deploys to       |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------------- | ---------------- |
| [`web-frontend/`](web-frontend/) | The marketing site: a single prerendered page for buyers                                                   | React 19, TypeScript, Vite, Tailwind v4 | Cloudflare Pages |
| [`backend/`](backend/)           | Kit Assistant, a WhatsApp bot (MVP): scan a kit's QR, browse its items, mark them used and request refills | Python, FastAPI, SQLAlchemy, SQLite     | Render           |

The two apps share no code and do not call each other over HTTP. They meet in WhatsApp: the site's "get in touch" buttons open a chat with the bot's number, pre-filled with `KIT-HOME01`, which starts the bot's demo kit flow.

Each folder has its own README with full setup, configuration and deployment notes:

- [`web-frontend/README.md`](web-frontend/README.md)
- [`backend/README.md`](backend/README.md)

## Quick start

**Website** (Node 22.12 or later; CI uses the version in `web-frontend/.node-version`):

```sh
cd web-frontend
npm install
npm run dev        # http://localhost:5173
```

**WhatsApp bot** (Python 3):

```sh
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env    # then fill in your Meta Cloud API credentials
uvicorn app.main:app --reload    # http://localhost:8000
```

The bot seeds a sample kit (`HOME01`) into `kit.db` on startup. To receive real WhatsApp messages it needs a public URL registered as the Meta webhook; see the backend README.

## Repository layout

```text
.github/workflows/ci.yml   CI for the website (lint, format, type-check, tests, build)
web-frontend/              website source, docs and specs (DOCs/)
backend/                   WhatsApp bot: FastAPI app, seed data, Procfile
```

## CI and deployment

- **CI.** GitHub Actions runs on every pull request and every push to `main`. It checks the website only, from `web-frontend/`. The backend has no CI yet.
- **Website.** Cloudflare Pages builds from this repo with the root directory set to `web-frontend`.
- **Bot.** Render builds from this repo with the root directory set to `backend`.
