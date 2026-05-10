from sqlalchemy import Column, Integer, String, Text
from database.db import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String(100))
    interaction_type = Column(String(50))
    date = Column(String(20))
    discussion_notes = Column(Text)
    product_discussed = Column(String(100))
    sentiment = Column(String(50))
    follow_up = Column(String(255))