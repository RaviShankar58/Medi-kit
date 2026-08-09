from datetime import datetime

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text, create_engine
from sqlalchemy.orm import DeclarativeBase, relationship, sessionmaker

from .config import DATABASE_URL

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    pass


class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False, default="household")

    sites = relationship("Site", back_populates="organization")


class Site(Base):
    __tablename__ = "sites"

    id = Column(Integer, primary_key=True)
    organization_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    name = Column(String, nullable=False)

    organization = relationship("Organization", back_populates="sites")
    kits = relationship("Kit", back_populates="site")


class Kit(Base):
    __tablename__ = "kits"

    id = Column(Integer, primary_key=True)
    site_id = Column(Integer, ForeignKey("sites.id"), nullable=False)
    name = Column(String, nullable=False)
    code = Column(String, unique=True, nullable=False, index=True)
    status = Column(String, nullable=False, default="ready")

    site = relationship("Site", back_populates="kits")
    items = relationship("Item", back_populates="kit")


class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True)
    kit_id = Column(Integer, ForeignKey("kits.id"), nullable=False)
    name = Column(String, nullable=False)
    quantity = Column(Integer, nullable=False, default=0)
    unit = Column(String, nullable=False, default="units")
    status = Column(String, nullable=False, default="ready")
    expiry_note = Column(String, nullable=True)

    what_it_is = Column(Text, nullable=True)
    when_to_use = Column(Text, nullable=True)
    how_to_use = Column(Text, nullable=True)
    who_can_use = Column(Text, nullable=True)
    warnings = Column(Text, nullable=True)
    storage = Column(Text, nullable=True)

    kit = relationship("Kit", back_populates="items")


class RefillRequest(Base):
    __tablename__ = "refill_requests"

    id = Column(Integer, primary_key=True)
    item_id = Column(Integer, ForeignKey("items.id"), nullable=False)
    kit_id = Column(Integer, ForeignKey("kits.id"), nullable=False)
    phone = Column(String, nullable=False)
    quantity_requested = Column(Integer, nullable=False, default=1)
    status = Column(String, nullable=False, default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)


class UsageLog(Base):
    __tablename__ = "usage_logs"

    id = Column(Integer, primary_key=True)
    item_id = Column(Integer, ForeignKey("items.id"), nullable=False)
    kit_id = Column(Integer, ForeignKey("kits.id"), nullable=False)
    phone = Column(String, nullable=False)
    action = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class ChatSession(Base):
    __tablename__ = "chat_sessions"

    phone = Column(String, primary_key=True)
    current_kit_id = Column(Integer, ForeignKey("kits.id"), nullable=True)
    current_item_id = Column(Integer, ForeignKey("items.id"), nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ProcessedMessage(Base):
    """Tracks WhatsApp message IDs already handled, so Meta's webhook
    retries (on any slow/non-2xx response) don't double-apply an action
    like mark-used or refill-request."""

    __tablename__ = "processed_messages"

    message_id = Column(String, primary_key=True)
    created_at = Column(DateTime, default=datetime.utcnow)


def init_db():
    Base.metadata.create_all(engine)


def get_or_create_session(db, phone):
    session = db.get(ChatSession, phone)
    if session is None:
        session = ChatSession(phone=phone)
        db.add(session)
        db.commit()
    return session


def is_duplicate_message(db, message_id):
    if not message_id:
        return False
    if db.get(ProcessedMessage, message_id):
        return True
    db.add(ProcessedMessage(message_id=message_id))
    db.commit()
    return False
