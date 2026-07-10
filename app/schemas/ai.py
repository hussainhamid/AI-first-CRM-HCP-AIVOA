from pydantic import BaseModel

class InteractionExtraction(BaseModel):
    hcp_name: str
    interaction_summary: str
    products_discussed: list[str]
    sentiment: str
    follow_up_action: str