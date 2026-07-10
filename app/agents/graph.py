from langgraph.graph import StateGraph, START, END

from app.agents.state import AgentState
from app.agents.nodes import log_interaction_node

builder = StateGraph(AgentState)

builder.add_node(
    "log_interaction",
    log_interaction_node
)

builder.add_edge(
    START,
    "log_interaction"
)

builder.add_edge(
    "log_interaction",
    END
)

graph = builder.compile()