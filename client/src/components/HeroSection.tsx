import { Button } from "@/components/ui/button";
import { Play, Info } from "lucide-react";
import { Link } from "wouter";
import type { AnimeResult } from "@shared/routes";

export function HeroSection({ anime }: { anime: AnimeResult }) {
  if (!anime) return null;

  const backdropUrl = anime.poster_path 
    ? `https://image.tmdb.org/t/p/original${anime.poster_path}` // Usually backdrop_path, but API returns poster_path mostly for trending. If backdrop exists use it.
    : null;

  return (
    <div className="relative w-full h-[60vh] min-h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {backdropUrl && (
          <img
            src={backdropUrl}
            alt={anime.title}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto px-4 h-full flex flex-col justify-center z-10">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold border border-primary/20 backdrop-blur-sm">
            <span>#{anime.id} Trending Now</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-white text-glow">
            {anime.title}
          </h1>
          
          <p className="text-lg text-muted-foreground line-clamp-3 md:line-clamp-2 max-w-xl">
            {anime.overview}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link href={`/anime/${anime.id}`}>
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12 shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                <Play fill="currentColor" className="mr-2 h-5 w-5" />
                Start Watching
              </Button>
            </Link>
            <Link href={`/anime/${anime.id}`}>
              <Button size="lg" variant="outline" className="rounded-full border-white/20 hover:bg-white/10 text-white font-bold px-8 h-12 backdrop-blur-sm">
                <Info className="mr-2 h-5 w-5" />
                More Details
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
