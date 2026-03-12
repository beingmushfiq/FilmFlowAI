# Modal & Zapier Integration - FilmFlow AI

## Modal (Compute & Cron)
- **Worker**: Python serverless worker.
- **Tasks**:
  - `sync_trending`: Runs every 24h to update the `trending_movies` cache in Supabase.
  - `recalculate_preferences`: Runs weekly to analyze user behavior and update mood embeddings.

## Zapier (Automation Triggers)
- **Trigger**: New item added to `watchlists` in Supabase.
- **Action**: Check JustWatch API via Zapier formatted webhook to see if the movie is now streaming on the user's platforms.
- **Notification**: Send a push/email if a watchlist item becomes "Free to Watch."

## Vercel (Deployment)
- **Frontend**: Next.js App Router.
- **API**: Vercel Serverless Functions for lightweight tasks.
- **Environment**: Staging and Production branches configured.
