import { useTrendingAnime } from "@/hooks/use-anime";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AnimeCard } from "@/components/AnimeCard";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { data: trending, isLoading, error } = useTrendingAnime();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !trending) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-destructive mb-2">Something went wrong</h2>
        <p className="text-muted-foreground">Could not load anime. Please try again later.</p>
      </div>
    );
  }

  // Featured anime is the first one
  const featured = trending[0];
  const list = trending.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection anime={featured} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 space-y-12">
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-display font-bold text-white relative pl-4 border-l-4 border-primary">
              Trending Now
            </h2>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {list.map((anime, index) => (
              <AnimeCard key={anime.id} anime={anime} index={index} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/20 py-12 mt-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p className="font-display font-bold text-xl text-white mb-4">
            Ani<span className="text-primary">Stream</span>
          </p>
          <p>© {new Date().getFullYear()} AniStream. All rights reserved.</p>
          <p className="mt-2 text-xs opacity-50">This site does not store any files on its server. All contents are provided by non-affiliated third parties.</p>
        </div>
      </footer>
    </div>
  );
}
