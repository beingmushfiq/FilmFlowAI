# Gemini API Integration - FilmFlow AI

## Purpose
Google Gemini 1.5 Pro acts as the core reasoning engine for natural language movie recommendations based on mood and nuanced preferences.

## Implementation
- **Model**: `gemini-1.5-pro-latest`
- **Backend**: Python (google-generativeai SDK).
- **Endpoint**: `/api/recommend` (FastAPI).

## Prompt Engineering Strategy
### System Prompt
> You are CineMatch, an expert film critic and psychologist. Your goal is to recommend 5 movies based on the user's mood, stylistic preferences, and specific requests. 
> You MUST return results in valid JSON format containing TMDB IDs and a brief 'why' for each recommendation.

### Context Enrichment
- Current trending movies (from TMDB).
- User's favorite genres (from Supabase).
- Recent watch history (from Supabase).

## Fallback Mechanism
If Gemini is unavailable, the system will fallback to TMDB's generic "Discover" API weighted by user genre preferences.
