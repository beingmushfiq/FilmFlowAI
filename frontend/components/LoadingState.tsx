"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 space-y-6">
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
        className="relative"
      >
        <div className="absolute inset-0 bg-primary blur-3xl opacity-20 rounded-full scale-150 animate-pulse"></div>
        <Sparkles className="w-16 h-16 text-primary relative z-10" />
      </motion.div>
      
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold tracking-tight">The Curator is thinking...</h3>
        <p className="text-muted-foreground animate-pulse">Analyzing your vibe and scanning the cinematic universe.</p>
      </div>

      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
            className="w-2 h-2 bg-primary rounded-full"
          />
        ))}
      </div>
    </div>
  );
}
