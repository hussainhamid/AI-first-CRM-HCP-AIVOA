from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.agents.crm_agent import crm_agent
from app.database.dependencies import get_db
from app.services.interaction_service import (
    save_interaction,
    get_all_interactions,
    get_interaction,
    update_interaction,
)


router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)


class InteractionRequest(BaseModel):
    interaction: str
    

class FollowupRequest(BaseModel):
    interaction_summary: str


class RecommendationRequest(BaseModel):
    interaction_summary: str


class EditInteractionRequest(BaseModel):
    interaction_id: int
    instruction: str
    
    
class InsightsRequest(BaseModel):
    interaction_summary: str


@router.post("/log-interaction")
async def log_interaction(
    data: InteractionRequest,
    db: Session = Depends(get_db)
):
    extracted = crm_agent.log(data.interaction)

    if "error" in extracted:
        return extracted

    saved = save_interaction(db, extracted)

    return {
        "message": "Interaction logged successfully",
        "interaction": {
            "id": saved.id,
            "hcp_name": saved.hcp_name,
            "interaction_type": saved.interaction_type,
            "date": saved.date,
            "time": saved.time,
            "attendees": saved.attendees,
            "topics_discussed": saved.topics_discussed,
            "interaction_summary": saved.interaction_summary,
            "products_discussed": saved.products_discussed,
            "sentiment": saved.sentiment,
            "follow_up_action": saved.follow_up_action,
            "created_at": saved.created_at,
        }
    }
    
    
# @router.get("/interactions")
# async def all_interactions(
#     db: Session = Depends(get_db)
# ):

#     interactions = get_all_interactions(db)

#     return interactions

@router.get("/interactions")
async def all_interactions(
    db: Session = Depends(get_db)
):
    interactions = get_all_interactions(db)

    return [
        {
            "id": i.id,
            "hcp_name": i.hcp_name,
            "interaction_type": i.interaction_type,
            "date": i.date,
            "time": i.time,
            "attendees": i.attendees,
            "topics_discussed": i.topics_discussed,
            "interaction_summary": i.interaction_summary,
            "products_discussed": i.products_discussed,
            "sentiment": i.sentiment,
            "follow_up_action": i.follow_up_action,
            "created_at": i.created_at.isoformat() if i.created_at else None,
        }
        for i in interactions
    ]



@router.post("/generate-followup")
async def generate_followup(
    data: FollowupRequest
):

    result = crm_agent.generate_followup(
        data.interaction_summary
    )

    return result


@router.post("/recommend-product")
async def recommend_product(
    data: RecommendationRequest
):

    result = crm_agent.recommend_product(
        data.interaction_summary
    )

    return result



@router.put("/edit-interaction")
async def edit_interaction(
    data: EditInteractionRequest,
    db: Session = Depends(get_db)
):

    interaction = get_interaction(
        db,
        data.interaction_id,
    )

    if not interaction:

        return {
            "error": "Interaction not found"
        }

    interaction_data = {
    "hcp_name": interaction.hcp_name,
    "interaction_summary": interaction.interaction_summary,
    "products_discussed": interaction.products_discussed,
    "sentiment": interaction.sentiment,
    "follow_up_action": interaction.follow_up_action,
}

    updated = crm_agent.edit_interaction(
        interaction_data,
        data.instruction,
    )

    interaction = update_interaction(
    db,
    data.interaction_id,
    updated
)

    return interaction


@router.post("/interaction-insights")
async def interaction_insights(
    data: InsightsRequest
):
    return crm_agent.interaction_insights(
        data.interaction_summary
    )