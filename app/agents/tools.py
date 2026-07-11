import json
from langchain_core.tools import tool
from app.agents.llm import llm

@tool 
def log_interaction(interaction: str):
    """
    Extract structured CRM information from an interaction.
    """
    
    prompt = f"""
You are an AI CRM assistant for a pharmaceutical company.

Your task is to analyze a medical representative's interaction with a Healthcare Professional (HCP) and extract structured CRM information.

Extract the following fields:

- hcp_name
- interaction_type (Examples: Sales Visit, Follow-up Visit, Product Discussion, Conference, Phone Call, Email)
- date (YYYY-MM-DD if mentioned, otherwise today's date)
- time (HH:MM AM/PM if mentioned, otherwise estimate based on context)
- attendees (List of everyone present in the meeting)
- topics_discussed (Important medical or business topics discussed)
- interaction_summary (2-4 sentence professional summary)
- products_discussed (List of pharmaceutical products mentioned)
- sentiment (positive, neutral, or negative)
- follow_up_action (Clear action items for the medical representative)

Rules:

1. Return ONLY valid JSON.
2. Do NOT wrap the response in markdown.
3. Do NOT include ```json.
4. Do NOT include explanations.
5. Every field must be present.
6. If information is missing, infer a reasonable value from the conversation.
7. attendees, topics_discussed and products_discussed MUST always be arrays.
8. interaction_summary should be concise and professional.

Return exactly this JSON format:

{{
    "hcp_name": "",
    "interaction_type": "",
    "date": "",
    "time": "",
    "attendees": [],
    "topics_discussed": [],
    "interaction_summary": "",
    "products_discussed": [],
    "sentiment": "",
    "follow_up_action": ""
}}

Interaction:

{interaction}
"""
    response = llm.invoke(prompt)

    content = response.content.strip()

    # Remove markdown code fences if present
    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]

    content = content.strip()

    try:
        return json.loads(content)
    except json.JSONDecodeError:
        return {
            "error": "Invalid JSON returned by LLM",
            "raw_response": response.content
        }
        
        

@tool
def generate_followup(interaction_summary: str):
    
    """
    Generate a professional follow-up for an HCP interaction.
    """

    prompt = f"""
You are a pharmaceutical CRM assistant.

Based on this interaction summary, generate a professional follow-up action.

Return ONLY JSON.

{{
    "follow_up":""
}}

Interaction Summary:

{interaction_summary}
"""

    response = llm.invoke(prompt)

    content = response.content.strip()

    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]

    return json.loads(content)



@tool
def recommend_product(interaction_summary: str):

    """
    Recommend relevant pharmaceutical products.
    """

    prompt = f"""
You are a pharmaceutical recommendation engine.

Return ONLY valid JSON.

Do not explain.
Do not think step by step.
Do not include markdown.

Schema:

{{
  "recommended_products":[
    {{
      "product_name":"",
      "description":"",
      "dosage_form":"",
      "key_benefits":[]
    }}
  ]
}}

Interaction:

{interaction_summary}
"""

    response = llm.invoke(prompt)
    
    content = response.content.strip()

    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]
        
    response = llm.invoke(prompt)

    if not content:
        return {
            "recommended_products": [],
            "error": "Model returned an empty response."
        }

    return json.loads(content)

@tool
def edit_interaction(
    interaction_data: dict,
    instruction: str,
):
    """
    Edit a structured CRM interaction using a natural language instruction.
    """

    prompt = f"""
You are an AI CRM assistant.

Current interaction:

{json.dumps(interaction_data, indent=2)}

User instruction:

{instruction}

Update the interaction according to the instruction.

Return ONLY valid JSON.

Do NOT wrap the JSON in markdown.
Do NOT add explanations.

Return this exact format:

{{
    "hcp_name":"",
    "interaction_summary":"",
    "products_discussed":[],
    "sentiment":"",
    "follow_up_action":""
}}
"""

    response = llm.invoke(prompt)

    content = response.content.strip()

    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]

    return json.loads(content)


@tool
def interaction_insights(interaction_summary: str):
    
    """
    Generate AI insights from an HCP interaction.
    """

    prompt = f"""
Analyze this healthcare professional interaction.

Return ONLY JSON.

{{
    "engagement_level":"",
    "next_best_action":"",
    "risk_level":""
}}

Interaction:

{interaction_summary}
"""

    response = llm.invoke(prompt)

    content = response.content.strip()

    if content.startswith("```json"):
        content = content.replace("```json", "", 1)

    if content.startswith("```"):
        content = content.replace("```", "", 1)

    if content.endswith("```"):
        content = content[:-3]

    return json.loads(content)