from fastapi import APIRouter
from sqlalchemy.orm import Session
from database.db import SessionLocal
from database.models import Interaction
from schemas.interaction_schema import ChatRequest
from agents.crm_agent import process_message

router = APIRouter()


def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post("/chat")
def chat(req: ChatRequest):

    result = process_message(req.message)

    db = SessionLocal()
    interaction = Interaction(
        hcp_name=result.get("hcp_name"),
        interaction_type=result.get("interaction_type"),
        date=result.get("date"),
        discussion_notes=result.get("discussion_notes"),
        product_discussed=result.get("product_discussed"),
        sentiment=result.get("sentiment"),
        follow_up=result.get("follow_up")
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return result