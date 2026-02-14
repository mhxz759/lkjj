import { z } from "zod";
import { insertUserSchema, users } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    register: {
      method: "POST" as const,
      path: "/api/register" as const,
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    login: {
      method: "POST" as const,
      path: "/api/login" as const,
      input: insertUserSchema,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: z.object({ message: z.string() }),
      },
    },
    logout: {
      method: "POST" as const,
      path: "/api/logout" as const,
      responses: {
        200: z.void(),
      },
    },
    me: {
      method: "GET" as const,
      path: "/api/user" as const,
      responses: {
        200: z.custom<typeof users.$inferSelect>().nullable(),
      },
    },
  },
  anime: {
    trending: {
      method: "GET" as const,
      path: "/api/anime/trending" as const,
      responses: {
        200: z.array(z.object({
          id: z.number(),
          title: z.string(),
          poster_path: z.string().nullable(),
          overview: z.string(),
          vote_average: z.number(),
          release_date: z.string().optional(),
        })),
      },
    },
    search: {
      method: "GET" as const,
      path: "/api/anime/search" as const,
      input: z.object({ q: z.string() }),
      responses: {
        200: z.array(z.object({
          id: z.number(),
          title: z.string(),
          poster_path: z.string().nullable(),
          overview: z.string(),
          vote_average: z.number(),
        })),
      },
    },
    details: {
      method: "GET" as const,
      path: "/api/anime/:id" as const,
      responses: {
        200: z.object({
          id: z.number(),
          name: z.string(),
          overview: z.string(),
          poster_path: z.string().nullable(),
          backdrop_path: z.string().nullable(),
          vote_average: z.number(),
          first_air_date: z.string(),
          number_of_seasons: z.number(),
          number_of_episodes: z.number(),
          seasons: z.array(z.object({
            season_number: z.number(),
            episode_count: z.number(),
            name: z.string(),
          })),
        }),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type UserResponse = typeof users.$inferSelect;
export type AnimeDetails = z.infer<typeof api.anime.details.responses[200]>;
export type AnimeResult = z.infer<typeof api.anime.trending.responses[200]>[number];
