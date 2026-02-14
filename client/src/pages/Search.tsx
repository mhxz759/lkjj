import { Navbar } from "@/components/Navbar";
import { AnimeCard } from "@/components/AnimeCard";
import { useAnimeSearch } from "@/hooks/use-anime";
import { useLocation } from "wouter";
import { Loader2, SearchX } from "lucide-react";

export default function SearchPage() {
  const [location] = useLocation();
  
  // Extract query from URL manually since wouter doesn't parse query params automatically in hook
  const searchParams = new URLSearchParams(window.location.search);
  const query = searchParams.get("q") || "";

  const { data: results, isLoading } = useAnimeSearch(query);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-8">
          Search Results for <span className="text-primary">"{query}"</span>
        </h1>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-10 w-10 text-primary animate-spin" />
          </div>
        ) : results && results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {results.map((anime, index) => (
              <AnimeCard key={anime.id} anime={anime} index={index} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <SearchX className="h-16 w-16 mb-4 opacity-50" />
            <p className="text-lg">No results found.</p>
            <p className="text-sm">Try searching for something else.</p>
          </div>
        )}
      </main>
    </div>
  );
}
