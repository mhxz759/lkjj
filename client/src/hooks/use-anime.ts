import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useTrendingAnime() {
  return useQuery({
    queryKey: [api.anime.trending.path],
    queryFn: async () => {
      const res = await fetch(api.anime.trending.path);
      if (!res.ok) throw new Error("Failed to fetch trending anime");
      return api.anime.trending.responses[200].parse(await res.json());
    },
  });
}

export function useAnimeSearch(query: string) {
  return useQuery({
    queryKey: [api.anime.search.path, query],
    queryFn: async () => {
      if (!query) return [];
      const url = `${api.anime.search.path}?q=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Search failed");
      return api.anime.search.responses[200].parse(await res.json());
    },
    enabled: query.length > 0,
  });
}

export function useAnimeDetails(id: number) {
  return useQuery({
    queryKey: [api.anime.details.path, id],
    queryFn: async () => {
      const url = buildUrl(api.anime.details.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch anime details");
      return api.anime.details.responses[200].parse(await res.json());
    },
  });
}
