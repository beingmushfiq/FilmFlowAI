# TMDB & NotebookLM Integration - FilmFlow AI

## TMDB API (The Metadata Engine)
- **Base URL**: `https://api.themoviedb.org/3`
- **Endpoints Used**:
  - `/movie/{id}`: Detailed movie information.
  - `/trending/movie/day`: For context enrichment.
  - `/search/movie`: For manual fallbacks.
  - `/movie/{id}/videos`: Fetching trailers.

## NotebookLM (The Research Brain)
### Use Case
Used to ingest film theory documents, critic reviews, and deep-dive analysis on specific genres to improve Gemini's recommendation "taste."

### Pipeline
1. **Source Collection**: Link YouTube video transcripts of video essays and PDF film journals.
2. **Insight Extraction**: Use NotebookLM to generate "Vibe Profiles" for thousands of movies.
3. **Integration**: Export structured insights into Supabase to augment movie metadata.

## Tools
- `tmdbv3api` (Python wrapper).
- Custom logic to sync TMDB data with Supabase `watchlists`.
