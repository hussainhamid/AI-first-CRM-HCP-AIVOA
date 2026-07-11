from sqlalchemy.orm import Session

from app.models.interaction import Interaction
from sqlalchemy import desc


def save_interaction(db: Session, data: dict):

    interaction = Interaction(
    hcp_name=data["hcp_name"],

    interaction_type=data["interaction_type"],

    date=data["date"],

    time=data["time"],

    attendees=data["attendees"],

    topics_discussed=data["topics_discussed"],

    interaction_summary=data["interaction_summary"],

    products_discussed=data["products_discussed"],

    sentiment=data["sentiment"],

    follow_up_action=data["follow_up_action"],
)

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return interaction


def get_interaction(db: Session, interaction_id: int):

    return (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )


def get_all_interactions(db: Session):
    return (
        db.query(Interaction)
        .order_by(desc(Interaction.created_at))
        .all()
    )


def update_interaction(
    db: Session,
    interaction_id: int,
    data: dict,
):

    interaction = get_interaction(
        db,
        interaction_id,
    )

    if not interaction:
        return None

    for key, value in data.items():

        setattr(
            interaction,
            key,
            value,
        )

    db.commit()
    db.refresh(interaction)

    return interaction