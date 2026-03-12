"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Popcorn, Sparkles, User, ArrowRight } from "lucide-react";
import { useState, useRef } from "react";
import ResultsGrid from "@/components/ResultsGrid";
import LoadingState from "@/components/LoadingState";
import { fetchRecommendations } from "@/utils/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await fetchRecommendations(query);
      setResults(data);
      // Smooth scroll to results after a brief delay for the animation
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 500);
    } catch (err) {
      setError("Failed to get recommendations. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative aurora-bg flex flex-col items-center overflow-x-hidden pt-20">
      
      {/* Navbar Mockup */}
      <nav className="fixed top-0 w-full p-6 sm:p-8 flex justify-between items-center max-w-7xl z-50 transition-all duration-300">
        <div className="flex items-center gap-2 group cursor-pointer">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Popcorn className="text-primary w-8 h-8" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight">FilmFlow <span className="text-primary">AI</span></span>
        </div>
        <div className="flex items-center gap-4 sm:gap-8">
          <button className="hidden sm:block text-muted-foreground hover:text-white transition-colors text-sm">Pricing</button>
          <button className="glass-panel px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-colors">
            <User className="w-4 h-4" /> Sign In
          </button>
        </div>
      </nav>

      {/* Hero Content Section */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center p-6 sm:p-24 w-full max-w-7xl">
        <div className="w-full text-center space-y-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-tight">
              Movies that match <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary/80 animate-gradient">
                your exact vibe.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Stop scrolling. Let Gemini 1.5 Pro analyze your mood and niche preferences to curate your next favorite film.
            </p>
          </motion.div>

          {/* Search Bar Bento Style */}
          <motion.form 
            onSubmit={handleSearch}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative group max-w-2xl mx-auto mb-16"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative glass-panel rounded-[2.5rem] p-2 flex items-center border border-white/10 shadow-2xl">
              <div className="pl-6 text-primary hidden sm:block">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <input 
                type="text" 
                placeholder="Describe your mood... e.g. 'Cozy noir with a jazz soundtrack'"
                className="bg-transparent border-none outline-none flex-1 px-4 py-5 text-lg placeholder:text-zinc-500"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-5 font-bold transition-all flex items-center gap-2 disabled:opacity-70 shadow-lg shadow-primary/20"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><Search className="w-5 h-5" /> Curate</>
                )}
              </button>
            </div>
          </motion.form>

          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-destructive text-sm font-medium"
            >
              {error}
            </motion.p>
          )}

          {/* Categories/Shortcuts */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            {["Neon Thriller", "Comfort Viewing", "Emotional Rollercoaster", "Artistic Sci-Fi"].map((tag, i) => (
              <motion.button 
                key={tag} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                onClick={() => setQuery(tag)}
                className="glass-card px-6 py-3 rounded-full text-sm text-muted-foreground hover:text-white hover:border-primary/50 transition-all flex items-center gap-2 group"
              >
                {tag} <ArrowRight className="w-3 h-3 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Results Section with AnimatePresence */}
      <AnimatePresence mode="wait">
        {(results || isLoading) && (
          <motion.div 
            id="results" 
            ref={resultsRef}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-zinc-950/80 backdrop-blur-3xl border-t border-white/10 pb-32 min-h-screen relative overflow-hidden"
          >
            {/* Background cinematic glow for results */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
               <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[200px] animate-pulse"></div>
               <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[200px] animate-pulse"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-24 relative z-10">
              {isLoading ? (
                <LoadingState />
              ) : (
                results && (
                  <ResultsGrid 
                    recommendations={results.recommendations} 
                    moodAnalysis={results.mood_analysis}
                  />
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none opacity-30 -z-10">
        <div className="absolute top-[15%] left-[5%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[150px] animate-float"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[35rem] h-[35rem] bg-purple-900/10 rounded-full blur-[180px] animate-float-delayed"></div>
      </div>
    </main>
  );
}

