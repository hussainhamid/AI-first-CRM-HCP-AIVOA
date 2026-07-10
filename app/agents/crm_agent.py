from app.agents.graph import graph
from app.agents.tools import (
    log_interaction,
    generate_followup,
    recommend_product,
    edit_interaction,
    interaction_insights,
)


class CRMAgent:

    def log(self, interaction: str):

        result = graph.invoke(
            {
                "interaction": interaction,
                "extracted_data": {}
            }
        )

        return result["extracted_data"]

    def generate_followup(self, interaction_summary: str):

        return generate_followup.invoke(
            {
                "interaction_summary": interaction_summary
            }
        )

    def recommend_product(self, interaction_summary: str):

        return recommend_product.invoke(
            {
                "interaction_summary": interaction_summary
            }
        )

    def edit_interaction(
    self,
    interaction_data: dict,
    instruction: str,
    ):

        return edit_interaction.invoke(
            {
                "interaction_data": interaction_data,
                "instruction": instruction,
            }
        )
        
        
    def interaction_insights(self, interaction_summary: str):

        return interaction_insights.invoke(
            {
                "interaction_summary": interaction_summary
            }
        )


crm_agent = CRMAgent()