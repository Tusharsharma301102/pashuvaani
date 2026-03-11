import os
from openai import OpenAI

class SpeechService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY not found in environment variables")

        self.client = OpenAI(api_key=self.api_key)

    async def speech_to_text(self, file):
        # file is UploadFile from FastAPI
        transcript = self.client.audio.transcriptions.create(
            model="whisper-1",
            file=file.file
        )
        return transcript.text


speech_service = SpeechService()