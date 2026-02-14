import { useAnimeDetails } from "@/hooks/use-anime";
import { Navbar } from "@/components/Navbar";
import { VideoPlayer } from "@/components/VideoPlayer";
import { EpisodeSelector } from "@/components/EpisodeSelector";
import { useRoute } from "wouter";
import { useState } from "react";
import { Loader2, Calendar, Star, Layers, Film } from "lucide-react";

export default function AnimeDetailsPage() {
  const [match, params] = useRoute("/anime/:id");
  const id = params ? parseInt(params.id) : 0;
  
  const { data: anime, isLoading } = useAnimeDetails(id);
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <Navbar />
        <h2 className="text-2xl font-bold mt-8">Anime not found</h2>
      </div>
    );
  }

  const backdropUrl = anime.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${anime.backdrop_path}`
    : null;

  return (
    <div className="min-h-screen bg-background pb-12">
      <Navbar />

      {/* Backdrop Header */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        {backdropUrl && (
          <img 
            src={backdropUrl} 
            alt={anime.name} 
            className="w-full h-full object-cover opacity-30 blur-sm scale-105" 
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-6 container mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2 text-glow">{anime.name}</h1>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
              <Star className="text-accent w-4 h-4" fill="currentColor" />
              <span className="text-white">{anime.vote_average.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
              <Calendar className="w-4 h-4" />
              <span>{anime.first_air_date}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
              <Layers className="w-4 h-4" />
              <span>{anime.number_of_seasons} Seasons</span>
            </div>
            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
              <Film className="w-4 h-4" />
              <span>{anime.number_of_episodes} Episodes</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column (Player + Info) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Player */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
                <span className="font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  Now Playing: S{season} E{episode}
                </span>
              </div>
              <VideoPlayer tmdbId={id} season={season} episode={episode} />
            </div>

            {/* Overview */}
            <div className="bg-card/30 rounded-xl p-6 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-3">Overview</h3>
              <p className="text-muted-foreground leading-relaxed">
                {anime.overview || "No synopsis available."}
              </p>
            </div>
          </div>

          {/* Sidebar (Episode Selector) */}
          <div className="lg:h-[calc(100vh-200px)] lg:sticky lg:top-24">
            <EpisodeSelector 
              details={anime} 
              currentSeason={season}
              currentEpisode={episode}
              onSeasonChange={setSeason}
              onEpisodeChange={setEpisode}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
