from pydantic import BaseModel

class InteractionBase(BaseModel):
    interaction: str