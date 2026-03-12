# Supabase Integration - FilmFlow AI

## Purpose
Supabase serves as our primary backend-as-a-service, handling authentication, database persistence, and real-time features.

## Authentication Flow
1. **Provider**: Email/Password + Google OAuth.
2. **Session Management**: Supabase GoTrue (JWT stored in cookies for Next.js SSR).
3. **Protected Routes**: Middleware checks for valid session before allowing access to Watchlists and Profile.

## Database Schema (PostgreSQL)
### `profiles`
- `id`: uuid (references auth.users)
- `username`: text
- `avatar_url`: text
- `updated_at`: timestamp

### `watchlists`
- `id`: uuid (primary key)
- `user_id`: uuid (references profiles.id)
- `movie_id`: int (TMDB ID)
- `title`: text
- `poster_path`: text
- `added_at`: timestamp

### `user_preferences`
- `user_id`: uuid (references profiles.id)
- `favorite_genres`: int[] (TMDB genre IDs)
- `disliked_genres`: int[]
- `mood_history`: jsonb

## Data Pipelines
- **Next.js Client**: Uses @supabase/supabase-js for client-side operations.
- **Python Backend**: Uses supabase-py for server-side preference analysis and data enrichment.
