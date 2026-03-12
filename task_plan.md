# Project Task Plan - FilmFlow AI

## Vision
Create a premium, AI-driven movie recommendation engine that understands user mood and stylistic preferences to suggest the perfect film in seconds.

## Product Goals
- Provide hyper-personalized movie suggestions using Gemini 1.5 Pro.
- Deliver a "Pro Max" UI/UX experience with cinematic animations.
- Integrate with TMDB for real-time movie data and trailers.
- Automate user engagement via smart notifications.

## Core Features
1. **Mood-Based Search**: Natural language input (e.g., "I want something dark but hopeful").
2. **AI Curator**: Interactive chat-like interface for deep discovery.
3. **Bento Grid Dashboard**: Visual discovery layout for trending and recommended films.
4. **Watchlist Management**: Save and organize movies to watch later.
5. **Direct Streaming Links**: One-click access to where to watch (via JustWatch API/TMDB).

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Python (FastAPI), Gemini API (Google Generative AI).
- **Database**: Supabase (PostgreSQL) + Auth.
- **Automation**: Modal (Cron jobs for data updates), Zapier (Workflow triggers).
- **Deployment**: Vercel.

## Architecture Overview
FilmFlow AI uses a decoupled architecture:
- **Client**: Next.js (React) handles UI and state.
- **AI Service**: Python FastAPI bridge for Gemini processing and complex RAG logic.
- **Data Layer**: Supabase handles user profiles, preferences, and persistence.
- **External APIs**: TMDB (Metadata), JustWatch (Streaming availability).

## Development Phases
1. **Blueprint**: Planning and structure.
2. **Link**: Infrastructure and API connections.
3. **Architect**: Core logic and UI implementation.
4. **Style**: Premium UI/UX and animations.
5. **Trigger**: Deployment and automation.

## Deployment Strategy
- Vercel for the frontend and API routes.
- Supabase for backend-as-a-service needs.

## Automation Strategy
- Daily updates of trending movies via Modal.
- Email/Push notifications for watchlist availability via Zapier.
