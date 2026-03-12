import os
import json
import logging
from typing import List, Optional
import google.generativeai as genai
from tmdbv3api import Movie, Trending, Genre
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configure APIs
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
tmdb_movie = Movie()
tmdb_trending = Trending()
tmdb_genre = Genre()

class MovieRecommendation(BaseModel):
    tmdb_id: int
    title: str
    why: str

class RecommendationResponse(BaseModel):
    recommendations: List[MovieRecommendation]
    mood_analysis: str

class MovieRecommender:
    def __init__(self):
        self.model = genai.GenerativeModel('gemini-1.5-pro-latest')

    def get_trending_context(self) -> str:
        """Fetches current trending movies for context."""
        try:
            trending = tmdb_trending.movie_day()
            movies = [f"{m.title} (ID: {m.id}): {m.overview[:100]}..." for m in trending[:10]]
            return "\n".join(movies)
        except Exception as e:
            logger.error(f"Error fetching trending: {e}")
            return ""

    def generate_recommendations(self, user_query: str, preferences: Optional[dict] = None) -> RecommendationResponse:
        """Uses Gemini to generate movie recommendations based on query and context."""
        
        trending_context = self.get_trending_context()
        
        system_prompt = f"""
        You are CineMatch, a world-class movie recommendation engine. 
        Analyze the user's mood and preferences to suggest exactly 5 movies.
        
        USER QUERY: {user_query}
        USER PREFERENCES: {json.dumps(preferences) if preferences else 'None provided'}
        
        CURRENT TRENDING CONTEXT (Use for inspiration if relevant):
        {trending_context}
        
        RULES:
        1. Return ONLY a valid JSON object.
        2. Format: {{"recommendations": [{{"tmdb_id": 123, "title": "...", "why": "..."}}], "mood_analysis": "..."}}
        3. 'why' should be exactly one sentence explaining why it fits the mood/request.
        4. Focus on high-quality matches.
        """

        try:
            response = self.model.generate_content(system_prompt)
            # Basic JSON extraction (Gemini sometimes adds markdown blocks)
            text = response.text.strip()
            if text.startswith("```json"):
                text = text.replace("```json", "").replace("```", "").strip()
            
            data = json.loads(text)
            return RecommendationResponse(**data)
        except Exception as e:
            logger.error(f"Gemini generation error: {e}")
            # Fallback to a simpler error response or generic recs
            raise e
