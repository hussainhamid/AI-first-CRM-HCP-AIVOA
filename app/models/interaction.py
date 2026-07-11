from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.sql import func

from app.database.base import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    hcp_name = Column(String, nullable=False)

    interaction_summary = Column(Text, nullable=False)

    products_discussed = Column(ARRAY(String), nullable=False)

    sentiment = Column(String, nullable=False)

    follow_up_action = Column(Text, nullable=False)
    
    interaction_type = Column(
    String,
    nullable=False
    )

    date = Column(
        String,
        nullable=False
    )

    time = Column(
        String,
        nullable=False
    )

    attendees = Column(
        ARRAY(String),
        nullable=False
    )

    topics_discussed = Column(
        ARRAY(String),
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
    