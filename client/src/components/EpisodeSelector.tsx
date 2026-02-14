import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AnimeDetails } from "@shared/routes";

interface EpisodeSelectorProps {
  details: AnimeDetails;
  currentSeason: number;
  currentEpisode: number;
  onSeasonChange: (season: number) => void;
  onEpisodeChange: (episode: number) => void;
}

export function EpisodeSelector({
  details,
  currentSeason,
  currentEpisode,
  onSeasonChange,
  onEpisodeChange,
}: EpisodeSelectorProps) {
  // Find current season object to get episode count
  const seasonData = details.seasons.find((s) => s.season_number === currentSeason);
  const episodeCount = seasonData ? seasonData.episode_count : 0;
  
  // Generate episode array
  const episodes = Array.from({ length: episodeCount }, (_, i) => i + 1);

  return (
    <div className="bg-card/50 border border-white/5 rounded-xl p-6 h-full flex flex-col gap-6">
      <div>
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <PlayCircle className="text-primary" />
          Select Episode
        </h3>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-muted-foreground ml-1">Season</label>
          <Select
            value={currentSeason.toString()}
            onValueChange={(val) => onSeasonChange(parseInt(val))}
          >
            <SelectTrigger className="w-full bg-background/50 border-white/10 focus:ring-primary/50">
              <SelectValue placeholder="Select Season" />
            </SelectTrigger>
            <SelectContent>
              {details.seasons
                .filter((s) => s.season_number > 0) // Filter out "Specials" (season 0) usually
                .map((season) => (
                  <SelectItem key={season.season_number} value={season.season_number.toString()}>
                    {season.name} ({season.episode_count} eps)
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <label className="text-sm font-medium text-muted-foreground ml-1 mb-2">Episodes</label>
        <ScrollArea className="flex-1 pr-4 -mr-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-2 pb-2">
            {episodes.map((ep) => (
              <button
                key={ep}
                onClick={() => onEpisodeChange(ep)}
                className={cn(
                  "h-12 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center border",
                  currentEpisode === ep
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                    : "bg-background/40 text-muted-foreground border-white/5 hover:bg-white/5 hover:text-white hover:border-white/20"
                )}
              >
                {ep}
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
