"use client";

import { motion } from "framer-motion";
import { Star, Play, Plus } from "lucide-react";

interface MovieCardProps {
  id: number;
  title: string;
  posterPath: string;
  why: string;
  rating?: number;
  index: number;
}

export default function MovieCard({ id, title, posterPath, why, rating = 8.5, index }: MovieCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative flex flex-col h-full bg-zinc-900/40 rounded-3xl overflow-hidden border border-white/5 hover:border-primary/40 hover:shadow-[0_20px_50px_rgba(124,58,237,0.2)] transition-all duration-500"
      role="article"
      aria-label={`Movie recommendation: ${title}`}
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={`https://image.tmdb.org/t/p/w500${posterPath}`} 
          alt={`Poster for ${title}`}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" aria-hidden="true" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 glass-panel px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold" aria-label={`Rating: ${rating.toFixed(1)} out of 10`}>
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          {rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2 italic mb-4">"{why}"</p>
        
        <div className="mt-auto flex items-center justify-between gap-2">
          <button 
            className="flex-1 bg-white text-black hover:bg-zinc-200 py-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all focus:ring-2 focus:ring-primary focus:outline-none"
            aria-label={`Play trailer for ${title}`}
          >
            <Play className="w-4 h-4 fill-black" /> Trailers
          </button>
          <button 
            className="w-10 h-10 glass-panel flex items-center justify-center rounded-xl hover:bg-primary/20 transition-all focus:ring-2 focus:ring-primary focus:outline-none"
            aria-label={`Add ${title} to watchlist`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
