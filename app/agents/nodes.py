from app.agents.state import AgentState
from app.agents.tools import log_interaction


def log_interaction_node(state: AgentState):

    extracted = log_interaction.invoke(
        {
            "interaction": state["interaction"]
        }
    )

    state["extracted_data"] = extracted
    
    return state