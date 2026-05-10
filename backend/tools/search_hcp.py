from sqlalchemy.orm import Session
from database.models import Interaction


def search_hcp(db: Session, hcp_name: str):

    interactions = db.query(Interaction).filter(
        Interaction.hcp_name == hcp_name
    ).all()

    return interactions