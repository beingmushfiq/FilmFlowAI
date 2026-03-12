"use client";

import { motion } from "framer-motion";
import { Search, Popcorn, Sparkles, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import ResultsGrid from "@/components/ResultsGrid";
import LoadingState from "@/components/LoadingState";
import { fetchRecommendations } from "@/utils/api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await fetchRecommendations(query);
      setResults(data);
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError("Failed to get recommendations. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative aurora-bg flex flex-col items-center overflow-x-hidden">
      
      {/* Navbar Mockup */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center max-w-7xl z-20">
        <div className="flex items-center gap-2">
          <Popcorn className="text-primary w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">FilmFlow <span className="text-primary">AI</span></span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-muted-foreground hover:text-white transition-colors">Pricing</button>
          <button className="glass-panel px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
            <User className="w-4 h-4" /> Sign In
          </button>
        </div>
      </nav>

      {/* Hero Content Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center p-6 sm:p-24 w-full">
        <div className="max-w-4xl w-full text-center space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 leading-tight">
              Movies that match <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                your exact vibe.
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-12">
              Stop scrolling. Let Gemini 1.5 Pro analyze your mood and preferences to curate the perfect cinematic experience.
            </p>
          </motion.div>

          {/* Search Bar Bento Style */}
          <motion.form 
            onSubmit={handleSearch}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative group max-w-2xl mx-auto mb-20"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-panel rounded-[2rem] p-2 flex items-center">
              <div className="pl-6 text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <input 
                type="text" 
                placeholder="Describe your mood... e.g. 'Slow thriller with dark neon aesthetics'"
                className="bg-transparent border-none outline-none flex-1 px-4 py-4 text-lg placeholder:text-zinc-500"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="bg-primary hover:bg-primary/90 text-white rounded-[1.5rem] px-8 py-4 font-semibold transition-all flex items-center gap-2 disabled:opacity-70"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><Search className="w-5 h-5" /> Curate</>
                )}
              </button>
            </div>
          </motion.form>

          {error && <p className="text-destructive text-sm font-medium mt-4">{error}</p>}

          {/* Categories/Shortcuts */}
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {["Cozy Noir", "Cyberpunk Vibe", "Indie Heartbreak", "High-Stakes Heist"].map((tag) => (
              <button 
                key={tag} 
                onClick={() => setQuery(tag)}
                className="glass-card px-5 py-2 rounded-full text-sm text-muted-foreground hover:text-white transition-all flex items-center gap-2"
              >
                {tag} <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      {(results || isLoading) && (
        <div id="results" className="w-full bg-zinc-950/50 backdrop-blur-3xl border-t border-white/5 pb-24 min-h-[50vh]">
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
      )}

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none opacity-20 -z-10">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[150px]"></div>
      </div>
    </main>
  );
}
