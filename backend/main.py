from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from recommender import MovieRecommender, RecommendationResponse
from webhooks import router as webhook_router
import os

app = FastAPI(title="FilmFlow AI API")
app.include_router(webhook_router)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to Vercel domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender = MovieRecommender()

@app.get("/")
async def root():
    return {"status": "FilmFlow AI is active"}

@app.post("/api/recommend", response_model=RecommendationResponse)
async def recommend_movies(
    query: str, 
    user_id: Optional[str] = None,
    authorization: Optional[str] = Header(None)
):
    """
    Main endpoint for getting AI movie recommendations.
    In a full implementation, this would fetch user preferences from Supabase if user_id is provided.
    """
    try:
        # For now, we pass simple query. Integration with Supabase preferences would happen here.
        result = recommender.generate_recommendations(query)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/movie/{movie_id}")
async def get_movie_details(movie_id: int):
    # This would proxy to TMDB to avoid exposing keys on client
    from tmdbv3api import Movie
    tmdb = Movie()
    try:
        details = tmdb.details(movie_id)
        return details
    except Exception as e:
        raise HTTPException(status_code=404, detail="Movie not found")
