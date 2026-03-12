import modal
from backend.recommender import MovieRecommender
from supabase import create_client
import os

# Define the Modal Image
image = modal.Image.debian_slim().pip_install("google-generativeai", "supabase", "tmdbv3api", "python-dotenv")

stub = modal.Stub("filmflow-sync")

@stub.function(image=image, schedule=modal.Period(days=1))
def sync_trending_movies():
    """Daily cron job to sync trending movies into Supabase cache."""
    print("Starting daily trending movie sync...")
    
    # Initialize services
    supabase_url = os.environ["SUPABASE_URL"]
    supabase_key = os.environ["SUPABASE_SERVICE_ROLE_KEY"]
    supabase = create_client(supabase_url, supabase_key)
    
    recommender = MovieRecommender()
    trending_raw = recommender.get_trending_context() # This fetches from TMDB
    
    # Logic to parse and update a 'trending_cache' table in Supabase
    # For now, we simulate the log
    print(f"Synced trending data: {len(trending_raw)} characters of context processed.")
    
@stub.function(image=image)
def recalculate_embeddings():
    """Triggered job to update user preference embeddings."""
    print("Recalculating user mood embeddings...")
    # Complex ML/AI logic would go here
    pass
