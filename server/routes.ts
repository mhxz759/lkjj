import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import fetch from "node-fetch";

const TMDB_API_KEY = "feecd96529202ee94267aeea28b2fb90";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  // Helper to fetch from TMDB
  async function fetchTMDB(endpoint: string, params: Record<string, string> = {}) {
    const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
    url.searchParams.append("api_key", TMDB_API_KEY);
    // Force Japanese Anime discovery defaults
    url.searchParams.append("language", "pt-BR"); // User spoke Portuguese, so use PT-BR
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    const res = await fetch(url.toString());
    if (!res.ok) {
      throw new Error(`TMDB API Error: ${res.statusText}`);
    }
    return res.json();
  }

  app.get(api.anime.trending.path, async (_req, res) => {
    try {
      // Discover Anime: Animation genre (16), Country JP, sorted by popularity
      const data = await fetchTMDB("/discover/tv", {
        with_genres: "16",
        with_origin_country: "JP",
        sort_by: "popularity.desc",
        page: "1"
      });
      
      const results = data.results.map((item: any) => ({
        id: item.id,
        title: item.name, // TV shows use 'name'
        poster_path: item.poster_path,
        overview: item.overview,
        vote_average: item.vote_average,
        release_date: item.first_air_date
      }));

      res.json(results);
    } catch (error) {
      console.error("TMDB Trending Error:", error);
      res.status(500).json({ message: "Failed to fetch trending anime" });
    }
  });

  app.get(api.anime.search.path, async (req, res) => {
    try {
      const q = req.query.q as string;
      if (!q) return res.json([]);

      const data = await fetchTMDB("/search/tv", {
        query: q,
        include_adult: "false"
      });

      // Filter somewhat for anime (naive check, but TMDB search is broad)
      // Ideally we check genre_ids includes 16 and origin_country includes JP, but search is search.
      const results = data.results
        .filter((item: any) => item.genre_ids?.includes(16)) // Ensure it's animation
        .map((item: any) => ({
          id: item.id,
          title: item.name,
          poster_path: item.poster_path,
          overview: item.overview,
          vote_average: item.vote_average
        }));

      res.json(results);
    } catch (error) {
      console.error("TMDB Search Error:", error);
      res.status(500).json({ message: "Failed to search anime" });
    }
  });

  app.get(api.anime.details.path, async (req, res) => {
    try {
      const id = req.params.id;
      const data = await fetchTMDB(`/tv/${id}`);
      
      res.json({
        id: data.id,
        name: data.name,
        overview: data.overview,
        poster_path: data.poster_path,
        backdrop_path: data.backdrop_path,
        vote_average: data.vote_average,
        first_air_date: data.first_air_date,
        number_of_seasons: data.number_of_seasons,
        number_of_episodes: data.number_of_episodes,
        seasons: data.seasons.map((s: any) => ({
          season_number: s.season_number,
          episode_count: s.episode_count,
          name: s.name
        })).filter((s: any) => s.season_number > 0) // Exclude "Specials" (season 0) usually
      });
    } catch (error) {
      console.error("TMDB Details Error:", error);
      res.status(404).json({ message: "Anime not found" });
    }
  });

  return httpServer;
}
