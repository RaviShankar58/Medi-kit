import hashlib
import hmac
import json

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, PlainTextResponse

from .config import APP_SECRET, VERIFY_TOKEN
from .db import SessionLocal, is_duplicate_message
from .handlers import handle_incoming_message
from .seed import seed as seed_db

app = FastAPI(title="Kit Assistant WhatsApp Bot")


def _verify_signature(raw_body: bytes, signature_header: str) -> bool:
    if not APP_SECRET:
        # No secret configured yet — allow through but this must be set
        # before relying on this webhook for anything real.
        return True
    if not signature_header or not signature_header.startswith("sha256="):
        return False
    expected = hmac.new(APP_SECRET.encode(), raw_body, hashlib.sha256).hexdigest()
    provided = signature_header.split("=", 1)[1]
    return hmac.compare_digest(expected, provided)


@app.on_event("startup")
def on_startup():
    # Idempotent — safe to run on every boot. Also re-seeds automatically
    # if Render's ephemeral disk wiped kit.db on a restart/redeploy.
    seed_db()


@app.get("/")
def health():
    return {"status": "ok"}


@app.get("/webhook")
def verify_webhook(request: Request):
    params = request.query_params
    if params.get("hub.mode") == "subscribe" and params.get("hub.verify_token") == VERIFY_TOKEN:
        return PlainTextResponse(content=params.get("hub.challenge", ""))
    return JSONResponse(status_code=403, content={"error": "verification failed"})


@app.post("/webhook")
async def receive_webhook(request: Request):
    raw_body = await request.body()

    if not _verify_signature(raw_body, request.headers.get("X-Hub-Signature-256", "")):
        return JSONResponse(status_code=403, content={"error": "invalid signature"})

    data = json.loads(raw_body)

    for entry in data.get("entry", []):
        for change in entry.get("changes", []):
            value = change.get("value", {})
            messages = value.get("messages")
            if not messages:
                continue
            for message in messages:
                phone = message.get("from")
                message_id = message.get("id")
                if not phone:
                    continue
                db = SessionLocal()
                try:
                    if is_duplicate_message(db, message_id):
                        continue
                finally:
                    db.close()
                handle_incoming_message(phone, message)

    return {"status": "ok"}
