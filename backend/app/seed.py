import os

import qrcode

from .config import WHATSAPP_DISPLAY_NUMBER
from .db import Item, Kit, Organization, Site, SessionLocal, init_db

QR_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "qr_codes")


def seed():
    init_db()
    db = SessionLocal()
    try:
        existing = db.query(Kit).filter_by(code="HOME01").first()
        if existing:
            print(f"Kit already seeded: {existing.name} (code={existing.code})")
            _generate_qr(existing.code)
            return

        org = Organization(name="Sharma Household", category="household")
        db.add(org)
        db.flush()

        site = Site(name="Home", organization_id=org.id)
        db.add(site)
        db.flush()

        kit = Kit(name="Home First Aid Kit", code="HOME01", site_id=site.id, status="ready")
        db.add(kit)
        db.flush()

        items = [
            Item(
                kit_id=kit.id,
                name="Paracetamol 500mg",
                quantity=8,
                unit="tablets",
                status="ready",
                expiry_note="Expires in 4 months",
                what_it_is="Paracetamol is a common medicine used to reduce fever and relieve mild to moderate pain.",
                when_to_use="Fever, headache, body ache, mild pain.",
                how_to_use=(
                    "Step 1: Read the label.\n"
                    "Step 2: Check the expiry date.\n"
                    "Step 3: Take 1 tablet with water, as per label dosage.\n"
                    "Step 4: Do not exceed the recommended daily amount."
                ),
                who_can_use="General adult use. Consult a doctor for children or if pregnant.",
                warnings=(
                    "Do not use if expired or packaging is damaged.\n"
                    "Do not exceed recommended dose.\n"
                    "Consult a professional for severe or persistent symptoms."
                ),
                storage="Store in a cool, dry place away from direct sunlight. Keep away from children.",
            ),
            Item(
                kit_id=kit.id,
                name="Bandage Roll",
                quantity=3,
                unit="units",
                status="ready",
                what_it_is="A sterile fabric roll used to cover and protect wounds or support injuries.",
                when_to_use="Cuts, scrapes, sprains, or to secure a dressing.",
                how_to_use=(
                    "Step 1: Clean the wound first.\n"
                    "Step 2: Wrap the bandage snugly, not too tight.\n"
                    "Step 3: Secure the end with a clip or tape."
                ),
                who_can_use="General use, no special training required.",
                warnings="Do not wrap too tightly — check for numbness or discoloration. Replace if soiled.",
                storage="Keep sealed and dry until use.",
            ),
            Item(
                kit_id=kit.id,
                name="Antiseptic Cream",
                quantity=1,
                unit="tube",
                status="low",
                expiry_note="Expires in 2 months",
                what_it_is="A topical cream that helps prevent infection in minor wounds.",
                when_to_use="Minor cuts, scrapes, and burns.",
                how_to_use=(
                    "Step 1: Clean the affected area.\n"
                    "Step 2: Apply a thin layer of cream.\n"
                    "Step 3: Cover with a bandage if needed."
                ),
                who_can_use="General use. Avoid on deep wounds or if allergic to any ingredient.",
                warnings="Do not use on deep or severe wounds. Discontinue if irritation occurs.",
                storage="Store in a cool, dry place. Keep the cap tightly closed.",
            ),
            Item(
                kit_id=kit.id,
                name="ORS Sachet",
                quantity=5,
                unit="sachets",
                status="ready",
                what_it_is="Oral Rehydration Salts used to replace fluids and electrolytes lost during dehydration.",
                when_to_use="Diarrhea, vomiting, heat exhaustion, or general dehydration.",
                how_to_use=(
                    "Step 1: Dissolve one sachet in the specified amount of clean water.\n"
                    "Step 2: Stir until fully dissolved.\n"
                    "Step 3: Drink over the course of a few hours."
                ),
                who_can_use="Safe for adults and children unless advised otherwise by a doctor.",
                warnings="Use only clean drinking water. Discard prepared solution after 24 hours.",
                storage="Store sachets in a dry place. Do not use if the sachet is torn or damp.",
            ),
        ]
        db.add_all(items)
        db.commit()

        print(f"Seeded kit '{kit.name}' with code {kit.code} and {len(items)} items.")
        _generate_qr(kit.code)
    finally:
        db.close()


def _generate_qr(kit_code):
    os.makedirs(QR_DIR, exist_ok=True)
    number = WHATSAPP_DISPLAY_NUMBER or "15551234567"
    link = f"https://wa.me/{number}?text=KIT-{kit_code}"
    img = qrcode.make(link)
    path = os.path.join(QR_DIR, f"{kit_code}.png")
    img.save(path)
    print(f"QR saved to {path}")
    print(f"Encodes: {link}")


if __name__ == "__main__":
    seed()
