from typing import TypedDict, Optional


class AgentState(TypedDict):
    action: str

    interaction: Optional[str]

    interaction_summary: Optional[str]

    original_interaction: Optional[str]

    instruction: Optional[str]

    extracted_data: Optional[dict]

    result: Optional[dict]