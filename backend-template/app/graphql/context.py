from __future__ import annotations
from app.db.session import SessionLocal

class Context:
    def __init__(self):
        self.db = SessionLocal()

def get_context():
    return Context()
