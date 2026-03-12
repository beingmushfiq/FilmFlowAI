# 🎬 FilmFlow AI: Personalized Movie Recommender

> **Experience the "Pro Max" of Movie Discovery.** Powered by Gemini 1.5 Pro and the BLAST Framework.

FilmFlow AI is a next-generation movie recommendation engine that understands your exact **vibe**. By leveraging Google's Gemini API for nuanced reasoning and TMDB for real-time metadata, FilmFlow delivers hyper-personalized suggestions wrapped in a cinematic, high-performance web experience.

![FilmFlow AI Banner](https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=2059&ixlib=rb-4.0.3)

---

## ✨ Key Features

- **🧠 AI Mood Reasoning**: Natural language understanding to find movies that match complex emotional states (e.g., "Something dark but hopeful with synthwave aesthetics").
- **🌌 Cinematic Bento UI**: A premium, motion-heavy interface featuring aurora backgrounds and glassmorphic components.
- **⚡ Pro Loading States**: Experience the AI "thinking" with cinematic loaders and micro-animations.
- **📦 Monorepo Architecture**: Decoupled Next.js 14 frontend and Python FastAPI backend.
- **🛠️ BLAST Framework Integrated**: Built using a systematic approach for speed, scalability, and design excellence.

---

## 🛠️ Tech Stack

### Frontend (The UI/UX Pro Max Vault)
- **Next.js 14** (App Router)
- **Tailwind CSS** (Custom Design Tokens)
- **Framer Motion** (Cinematic Animations)
- **Lucide React** (High-quality Icons)

### Backend (The AI Engine)
- **FastAPI** (Python 3.11+)
- **Google Gemini 1.5 Pro** (Reasoning & Recommendations)
- **TMDB API** (Movie Metadata & Media Assets)
- **Pydantic** (Data Validation)

### Infrastructure & Automation
- **Supabase** (PostgreSQL + Auth)
- **Vercel** (Unified Hosting)
- **Modal** (Daily Trending Syncs & Embeddings)
- **Zapier** (Automation Webhooks)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- [TMDB API Key](https://www.themoviedb.org/documentation/api)
- [Google Gemini API Key](https://ai.google.dev/)
- [Supabase Project](https://supabase.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/filmflow-ai.git
cd filmflow-ai
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
# Create a .env.local with NEXT_PUBLIC_API_URL=http://localhost:8000
npm run dev
```

---

## 🏗️ Architecture: The BLAST Pipeline

### 1️⃣ BLUEPRINT
Strategic planning, project memory establishment (`task_plan.md`), and core constitution.

### 2️⃣ LINK
Connecting universal remotes: Gemini for reasoning, TMDB for metadata, and Supabase for persistence.

### 3️⃣ ARCHITECT
Building the functional core. Deployed as a monorepo with Vercel and Modal.

### 4️⃣ STYLE
Applying the 5D design model: Skeleton (Bento), Skin (Aurora), Soul (Motion), Conversion, and Audit.

### 5️⃣ TRIGGER
Final deployment, automated maintenance cron jobs, and Zapier-powered workflows.

---

## 📁 Project Structure

```text
/filmflow-ai
├── /frontend          # Next.js 14 Application
│   ├── /app            # Pages & Routes
│   ├── /components     # Framer Motion Components
│   └── /utils          # API Clients
├── /backend           # FastAPI Microservice
│   ├── main.py         # Entry Point
│   ├── recommender.py  # Gemini AI Logic
│   └── webhooks.py     # Zapier Handlers
├── /integrations      # Link Phase Documentation
├── /database          # PostgreSQL Schemas
├── vercel.json        # Unified Deployment Config
└── task_plan.md       # BLAST Roadmap
```

---

## 🚢 Full Deployment Guide

Follow these steps to transition from local development to a live production environment.

### 1. Database & Security (Supabase)
1.  **Create a New Project** on [Supabase.com](https://supabase.com/).
2.  **Apply Schema**: Go to the **SQL Editor** and paste the contents of `database/schema.sql`. Run the query to create your tables (`profiles`, `watchlists`, `user_preferences`).
3.  **Enable Site URL**: In **Authentication > Settings**, add your Vercel deployment URL to the "Site URL" and "Redirect URLs".

### 2. API Configuration (Intelligence)
Gather your keys and ensure they are added to both your local `.env` and Vercel Environment Variables:
- **`GEMINI_API_KEY`**: Get it from [Google AI Studio](https://aistudio.google.com/).
- **`TMDB_API_KEY`**: Create an account on [TheMovieDB](https://www.themoviedb.org/) and generate an API Read Access Token.
- **`SUPABASE_URL` & `SUPABASE_ANON_KEY`**: Found in **Project Settings > API**.

### 3. Vercel Hosting (Production)
FilmFlow AI is configured for a **Monorepo** deployment on Vercel:
1.  **Connect Repo**: Import your GitHub repository to Vercel.
2.  **Framework Preset**: Select **Next.js**.
3.  **Environment Variables**: Add all keys mentioned above.
4.  **Backend Proxy**: Vercel will automatically use `vercel.json` to route `/api/*` requests to the Python FastAPI backend.

### 4. Automation (Trigger Phase)
To enable daily syncs and AI maintenance:
1.  **Modal Setup**: Install the Modal CLI (`pip install modal`) and run `modal token set`.
2.  **Deploy Worker**: Run `modal deploy backend/modal_worker.py` to activate the daily trending movie sync.
3.  **Zapier Integration**: Create a Zap that triggers on "New Item in Watchlist" and sends a POST request to your `/api/webhooks/zapier` endpoint.

---

## 📄 License
MIT License - Copyright (c) 2026 FilmFlow AI.

---

> **Built with ⚡ by the BLAST Framework.**
