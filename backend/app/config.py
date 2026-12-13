import os

from dotenv import load_dotenv

load_dotenv()

WHATSAPP_TOKEN = os.getenv("WHATSAPP_TOKEN", "")
PHONE_NUMBER_ID = os.getenv("PHONE_NUMBER_ID", "")
GRAPH_API_VERSION = os.getenv("GRAPH_API_VERSION", "v19.0")
VERIFY_TOKEN = os.getenv("VERIFY_TOKEN", "verify_me_kit_app")
APP_SECRET = os.getenv("APP_SECRET", "")
WHATSAPP_DISPLAY_NUMBER = os.getenv("WHATSAPP_DISPLAY_NUMBER", "")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./kit.db")
