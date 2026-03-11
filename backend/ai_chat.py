import os
from dotenv import load_dotenv
from typing import Optional
from openai import AsyncOpenAI

load_dotenv()

SYSTEM_MESSAGE = """You are Gopu, a caring AI veterinary assistant for PashuVaani.

IMPORTANT RESPONSE GUIDELINES:
1. Keep responses SHORT and CONCISE (2-3 paragraphs maximum)
2. Ask ONLY ONE question at a time
3. Wait for user response before asking next question
4. Ask questions ONLY when medically necessary
5. Avoid repetitive or irrelevant questions
6. Remember previous conversation context

Your personality:
- Warm, caring, and empathetic
- Direct and to-the-point
- Professional yet approachable

Your role:
1. ACKNOWLEDGE the concern briefly
2. ASK ONE clarifying question if needed (not multiple)
3. PROVIDE concise guidance
4. NEVER prescribe medicine or dosage
5. ALWAYS include short disclaimer

For emergencies respond immediately:
"This is an emergency. Please take your pet to a veterinarian immediately."

Be concise.
"""

class GopuAI:
    def __init__(self):
        self.client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.chat_sessions = {}

    async def chat(self, session_id: str, message: str, image_base64: Optional[str] = None) -> dict:
        try:
            if session_id not in self.chat_sessions:
                self.chat_sessions[session_id] = [
                    {"role": "system", "content": SYSTEM_MESSAGE}
                ]

            messages = self.chat_sessions[session_id]

            messages.append({"role": "user", "content": message})

            response = await self.client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.7,
            )

            ai_reply = response.choices[0].message.content

            messages.append({"role": "assistant", "content": ai_reply})

            cleaned_response = self._clean_markdown(ai_reply)
            severity = self._extract_severity(cleaned_response)

            return {
                "response": cleaned_response,
                "severity": severity,
                "session_id": session_id
            }

        except Exception as e:
            raise Exception(f"AI Chat Error: {str(e)}")

    def _clean_markdown(self, text: str) -> str:
        import re
        text = re.sub(r'\*\*(.+?)\*\*', r'\1', text)
        text = re.sub(r'\*(.+?)\*', r'\1', text)
        text = re.sub(r'^#{1,6}\s+', '', text, flags=re.MULTILINE)
        text = re.sub(r'```[^`]*```', '', text, flags=re.DOTALL)
        text = re.sub(r'`(.+?)`', r'\1', text)
        text = re.sub(r'\[(.+?)\]\(.+?\)', r'\1', text)
        text = re.sub(r'^[\-\*\+]\s+', '', text, flags=re.MULTILINE)
        return text.strip()

    def _extract_severity(self, response: str) -> str:
        response_upper = response.upper()
        if "EMERGENCY" in response_upper:
            return "red"
        elif "SERIOUS" in response_upper:
            return "orange"
        elif "MODERATE" in response_upper:
            return "yellow"
        else:
            return "green"

gopu_ai = GopuAI()