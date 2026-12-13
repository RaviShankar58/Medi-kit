import requests

from .config import GRAPH_API_VERSION, PHONE_NUMBER_ID, WHATSAPP_TOKEN


def _url():
    return f"https://graph.facebook.com/{GRAPH_API_VERSION}/{PHONE_NUMBER_ID}/messages"


def _headers():
    return {
        "Authorization": f"Bearer {WHATSAPP_TOKEN}",
        "Content-Type": "application/json",
    }


def _post(payload):
    resp = requests.post(_url(), headers=_headers(), json=payload, timeout=10)
    if resp.status_code >= 400:
        print("WhatsApp API error:", resp.status_code, resp.text)
    return resp


def send_text(to, body):
    payload = {
        "messaging_product": "whatsapp",
        "to": to,
        "type": "text",
        "text": {"body": body},
    }
    return _post(payload)


def send_list_message(to, header, body, button_text, sections):
    payload = {
        "messaging_product": "whatsapp",
        "to": to,
        "type": "interactive",
        "interactive": {
            "type": "list",
            "header": {"type": "text", "text": header[:60]},
            "body": {"text": body[:1024]},
            "action": {"button": button_text[:20], "sections": sections},
        },
    }
    return _post(payload)


def send_button_message(to, body, buttons):
    payload = {
        "messaging_product": "whatsapp",
        "to": to,
        "type": "interactive",
        "interactive": {
            "type": "button",
            "body": {"text": body[:1024]},
            "action": {
                "buttons": [
                    {"type": "reply", "reply": {"id": b["id"], "title": b["title"][:20]}}
                    for b in buttons[:3]
                ]
            },
        },
    }
    return _post(payload)
