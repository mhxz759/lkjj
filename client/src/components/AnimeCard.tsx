import { Link } from "wouter";
import { Star, Play } from "lucide-react";
import type { AnimeResult } from "@shared/routes";
import { motion } from "framer-motion";

interface AnimeCardProps {
  anime: AnimeResult;
  index?: number;
}

export function AnimeCard({ anime, index = 0 }: AnimeCardProps) {
  const imageUrl = anime.poster_path 
    ? `https://image.tmdb.org/t/p/w500${anime.poster_path}`
    : "https://placehold.co/500x750/231636/FFF?text=No+Image";

  return (
    <Link href={`/anime/${anime.id}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        className="group relative flex flex-col gap-2 cursor-pointer w-full"
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-card shadow-lg ring-1 ring-white/10 transition-all duration-300 group-hover:ring-primary/50 group-hover:shadow-primary/20 group-hover:-translate-y-1">
          {/* Image */}
          <img 
            src={imageUrl} 
            alt={anime.title} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/50 transform scale-50 group-hover:scale-100 transition-transform duration-300">
              <Play fill="white" className="text-white ml-1" />
            </div>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-accent border border-white/10">
            <Star size={12} fill="currentColor" />
            {anime.vote_average.toFixed(1)}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
            {anime.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {anime.overview || "No description available."}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
