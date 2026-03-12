# Blueprint Overview - FilmFlow AI

## Product Concept
**FilmFlow AI** is a next-generation movie recommendation platform that goes beyond simple category filtering. By leveraging the Gemini API's reasoning capabilities, it understands user moods, stylistic preferences, and niche requests to provide the perfect "watching vibe."

## Architecture Outline
- **Frontend (Next.js)**: Server-side rendering for SEO, client-side Framer Motion for premium feel.
- **AI Engine (Python/FastAPI)**: A dedicated microservice for RAG (Retrieval-Augmented Generation) integrating TMDB metadata with Gemini's reasoning.
- **Data Persistence (Supabase)**: User profiles, history, and watchlist.
- **Orchestration (Vercel)**: Unified hosting for frontend and serverless backend functions.

## Tech Stack
- UI: React, Tailwind CSS, Framer Motion, Radix UI (Shadcn/UI).
- AI: Google Gemini 1.5 Pro.
- Backend: FastAPI, Python 3.11+.
- Storage: PostgreSQL (Supabase).
- CI/CD: Vercel, GitHub Actions.

## File System Structure
```text
/filmflow-ai
├── /frontend          # Next.js Application
│   ├── /components     # UI Components (Atomic Design)
│   ├── /app            # App Router (Pages & API Routes)
│   └── /styles         # Global CSS & Tailwind Config
├── /backend           # Python FastAPI Service
│   ├── /api            # Endpoint definitions
│   ├── /services       # AI Logic & TMDB integration
│   └── /models         # Data schemas
├── /integrations      # BLAST Link Phase docs
├── /docs              # System documentation
├── task_plan.md
└── project_constitution.md
```

## Data Flow
1. **User Input**: User enters mood/style (e.g., "Something futuristic but slow").
2. **Context Enrichment**: System fetches trending movies/user history from TMDB/Supabase.
3. **AI Reasoning**: Gemini processes the prompt + context to select the top 5 matches.
4. **Metadata Fetch**: Backend pulls detailed posters/trailers from TMDB for the matches.
5. **Presentation**: Frontend renders a cinematic Bento Grid with auto-playing trailers.

## System Modules
- **Auth Module**: Secure login via Supabase.
- **Recommendation Engine**: Gemini-powered matching logic.
- **Media Engine**: TMDB API wrapper for high-res assets.
- **Watchlist Sync**: Real-time updates for saved movies.
