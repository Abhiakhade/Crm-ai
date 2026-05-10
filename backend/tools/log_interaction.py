from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os
import json

load_dotenv()

llm = ChatGroq(
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model_name="openai/gpt-oss-120b"
)


def log_interaction(message):

    prompt = f"""
    Extract CRM interaction details from the message.

    Return ONLY valid JSON.

    Required fields:
    - hcp_name
    - interaction_type
    - date
    - discussion_notes
    - product_discussed
    - sentiment
    - follow_up
      Message:
    {message}
    """

    response = llm.invoke(prompt)

    content = response.content

    try:
        data = json.loads(content)
        return data

    except Exception:
        return {
            "hcp_name": "Unknown",
            "interaction_type": "Meeting",
            "date": "",
            "discussion_notes": message,
            "product_discussed": "",
            "sentiment": "Neutral",
            "follow_up": ""
        }