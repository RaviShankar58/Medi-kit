import re
from datetime import datetime

from .db import ChatSession, Item, Kit, RefillRequest, SessionLocal, UsageLog, get_or_create_session
from .whatsapp_client import send_button_message, send_list_message, send_text

KIT_CODE_RE = re.compile(r"^KIT[-\s]?([A-Z0-9]+)$", re.IGNORECASE)
GREETINGS = {"hi", "hello", "hey", "menu", "start"}


def handle_incoming_message(phone, message):
    db = SessionLocal()
    try:
        session = get_or_create_session(db, phone)
        msg_type = message.get("type")

        if msg_type == "text":
            _handle_text(db, phone, session, message["text"]["body"].strip())
        elif msg_type == "interactive":
            interactive = message["interactive"]
            if interactive.get("type") == "list_reply":
                _handle_selection(db, phone, session, interactive["list_reply"]["id"])
            elif interactive.get("type") == "button_reply":
                _handle_selection(db, phone, session, interactive["button_reply"]["id"])
        else:
            send_text(phone, "I can only read text and menu selections right now. Type 'menu' to see options.")
    finally:
        db.close()


def _handle_text(db, phone, session, text):
    match = KIT_CODE_RE.match(text)
    if match:
        code = match.group(1).upper()
        kit = db.query(Kit).filter_by(code=code).first()
        if not kit:
            send_text(phone, f"Kit code '{code}' not found. Please check the QR code and try again.")
            return
        session.current_kit_id = kit.id
        session.current_item_id = None
        db.commit()
        _send_kit_dashboard(phone, kit, db)
        return

    if text.lower() in GREETINGS:
        if session.current_kit_id:
            kit = db.get(Kit, session.current_kit_id)
            if kit:
                _send_kit_dashboard(phone, kit, db)
                return
        send_text(
            phone,
            "👋 Welcome to Kit Assistant.\n\nScan the QR code on your first aid kit to get started, "
            "or type the kit code directly, e.g. KIT-HOME01.",
        )
        return

    send_text(phone, "Sorry, I didn't understand that. Type 'menu' or scan a kit QR code to get started.")


def _handle_selection(db, phone, session, selection_id):
    if selection_id.startswith("item_"):
        item = db.get(Item, int(selection_id.split("_", 1)[1]))
        if item:
            session.current_item_id = item.id
            db.commit()
            _send_item_detail(phone, item)
        return

    if selection_id == "action_refill":
        kit = db.get(Kit, session.current_kit_id) if session.current_kit_id else None
        if not kit:
            send_text(phone, "Please scan a kit QR code first.")
            return
        rows = [
            {
                "id": f"refillitem_{i.id}",
                "title": i.name[:24],
                "description": f"{i.quantity} {i.unit} in stock",
            }
            for i in kit.items[:10]
        ]
        send_list_message(
            phone,
            "Request Refill",
            "Which item needs a refill?",
            "Select Item",
            [{"title": "Items", "rows": rows}],
        )
        return

    if selection_id.startswith("refillitem_"):
        item = db.get(Item, int(selection_id.split("_", 1)[1]))
        if item:
            _create_refill_request(db, item, phone)
            send_text(phone, f"✅ Refill requested for {item.name}. Our team has been notified.")
        return

    if selection_id.startswith("request_refill_"):
        item = db.get(Item, int(selection_id.split("_", 2)[2]))
        if item:
            _create_refill_request(db, item, phone)
            send_text(phone, f"✅ Refill requested for {item.name}. Our team has been notified.")
        return

    if selection_id.startswith("mark_used_"):
        item = db.get(Item, int(selection_id.split("_", 2)[2]))
        if item:
            _mark_used(db, item, phone)
            send_text(
                phone,
                f"Noted. {item.name} usage logged.\nRemaining: {item.quantity} {item.unit} "
                f"({'low stock' if item.status == 'low' else item.status}).",
            )
        return

    if selection_id == "action_history":
        kit = db.get(Kit, session.current_kit_id) if session.current_kit_id else None
        if kit:
            _send_kit_history(phone, kit, db)
        return

    if selection_id == "back_to_kit":
        kit = db.get(Kit, session.current_kit_id) if session.current_kit_id else None
        if kit:
            _send_kit_dashboard(phone, kit, db)
        return

    send_text(phone, "That option isn't available anymore. Type 'menu' to see the kit again.")


def _send_kit_dashboard(phone, kit, db):
    items = kit.items
    low_count = sum(1 for i in items if i.status == "low")
    site_name = kit.site.name if kit.site else ""

    body = (
        f"{site_name}\n"
        f"{len(items)} items · {low_count} low stock\n\n"
        "Select an item to view details, or choose an action below."
    )

    item_rows = [
        {
            "id": f"item_{i.id}",
            "title": i.name[:24],
            "description": f"{i.quantity} {i.unit} · {i.status}",
        }
        for i in items[:8]
    ]
    action_rows = [
        {"id": "action_refill", "title": "Request Refill", "description": "Ask for restock on an item"},
        {"id": "action_history", "title": "Kit History", "description": "Recent activity in this kit"},
    ]

    sections = [{"title": "Items in this kit", "rows": item_rows}] if item_rows else []
    sections.append({"title": "Kit Actions", "rows": action_rows})

    send_list_message(phone, kit.name, body, "View Kit", sections)


def _send_item_detail(phone, item):
    text = (
        f"*{item.name}*\n"
        f"Qty: {item.quantity} {item.unit} · Status: {item.status}\n"
        + (f"Expiry: {item.expiry_note}\n" if item.expiry_note else "")
        + "\n"
        f"*What it is*\n{item.what_it_is or '—'}\n\n"
        f"*When to use*\n{item.when_to_use or '—'}\n\n"
        f"*How to use*\n{item.how_to_use or '—'}\n\n"
        f"*Who can use it*\n{item.who_can_use or '—'}\n\n"
        f"*Warnings*\n{item.warnings or '—'}\n\n"
        f"*Storage*\n{item.storage or '—'}"
    )
    send_text(phone, text)

    buttons = [
        {"id": f"mark_used_{item.id}", "title": "Mark as Used"},
        {"id": f"request_refill_{item.id}", "title": "Request Refill"},
        {"id": "back_to_kit", "title": "Back to Kit"},
    ]
    send_button_message(phone, "What would you like to do?", buttons)


def _send_kit_history(phone, kit, db):
    usage = db.query(UsageLog).filter_by(kit_id=kit.id).order_by(UsageLog.created_at.desc()).limit(5).all()
    refills = (
        db.query(RefillRequest).filter_by(kit_id=kit.id).order_by(RefillRequest.created_at.desc()).limit(5).all()
    )

    events = []
    for u in usage:
        item = db.get(Item, u.item_id)
        events.append((u.created_at, f"• {item.name if item else 'Item'} marked used"))
    for r in refills:
        item = db.get(Item, r.item_id)
        events.append((r.created_at, f"• Refill requested — {item.name if item else 'Item'} ({r.status})"))

    events.sort(key=lambda e: e[0] or datetime.min, reverse=True)

    if not events:
        send_text(phone, f"No activity recorded yet for {kit.name}.")
        return

    lines = "\n".join(f"{e[1]} — {e[0].strftime('%d %b, %H:%M')}" for e in events[:8])
    send_text(phone, f"*Recent activity — {kit.name}*\n\n{lines}")


def _create_refill_request(db, item, phone):
    request = RefillRequest(
        item_id=item.id,
        kit_id=item.kit_id,
        phone=phone,
        quantity_requested=max(item.quantity, 1),
        status="pending",
    )
    item.status = "refill_pending"
    db.add(request)
    db.commit()


def _mark_used(db, item, phone):
    if item.quantity > 0:
        item.quantity -= 1
    if item.quantity <= 2 and item.status not in ("refill_pending",):
        item.status = "low"
    elif item.status not in ("refill_pending",):
        item.status = "ready"
    log = UsageLog(item_id=item.id, kit_id=item.kit_id, phone=phone, action="used")
    db.add(log)
    db.commit()
