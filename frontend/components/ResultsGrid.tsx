"use client";

import { motion } from "framer-motion";
import MovieCard from "./MovieCard";

interface Recommendation {
  tmdb_id: number;
  title: string;
  why: string;
  poster_path?: string;
}

interface ResultsGridProps {
  recommendations: Recommendation[];
  moodAnalysis: string;
}

export default function ResultsGrid({ recommendations, moodAnalysis }: ResultsGridProps) {
  return (
    <section className="w-full max-w-7xl mx-auto py-16 px-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight mb-2">The Curator's Choice</h2>
        <p className="text-muted-foreground max-w-2xl">{moodAnalysis}</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {recommendations.map((movie, i) => (
          <MovieCard 
            key={movie.tmdb_id}
            id={movie.tmdb_id}
            title={movie.title}
            posterPath={movie.poster_path || "/default-poster.jpg"}
            why={movie.why}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
