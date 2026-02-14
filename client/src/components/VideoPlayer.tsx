import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface VideoPlayerProps {
  tmdbId: number;
  season: number;
  episode: number;
}

export function VideoPlayer({ tmdbId, season, episode }: VideoPlayerProps) {
  const [loading, setLoading] = useState(true);
  const src = `https://superflixapi.one/serie/${tmdbId}/${season}/${episode}`;

  // Reset loading state when source changes
  useEffect(() => {
    setLoading(true);
  }, [src]);

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 group">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground font-medium">Loading Stream...</p>
          </div>
        </div>
      )}
      
      <iframe
        src={src}
        className="w-full h-full"
        frameBorder="0"
        allowFullScreen
        onLoad={() => setLoading(false)}
        title="Video Player"
      />
      
      {/* Cinematic glow effect behind player */}
      <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
    </div>
  );
}
