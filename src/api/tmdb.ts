import { fixtures } from "../data/fixtures";
import { Movie } from "../types";
const BASE = "https://api.themoviedb.org/3";
// EXPO_PUBLIC_TMDB_ACCESS_TOKEN=eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZmI0OGU2ZWFjMzJkNjExMWU5MDJiZWFlNjM5MzY4YyIsIm5iZiI6MTc5NTk0NDI5Mi4yNiwic3ViIjoiNmIwYmVmNjRmN2E5YjBhMDQ4OWI5YWJlIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.BrzO3SOnfblvA7sAiLMAKU8MsExcPSJgDk9ZVIACWLI
const token = process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN;
function normalize(m: any): Movie {
  return {
    id: m.id,
    title: m.title ?? m.name ?? "Untitled",
    overview: m.overview ?? "",
    releaseDate: m.release_date ?? "",
    voteAverage: m.vote_average ?? 0,
    voteCount: m.vote_count ?? 0,
    posterPath: m.poster_path ?? null,
    backdropPath: m.backdrop_path ?? null,
    genreIds: m.genre_ids ?? [],
  };
}
export async function getMovies(
  language: string,
  page = 1,
): Promise<{ movies: Movie[]; offline: boolean }> {
  if (!token) return { movies: page === 1 ? fixtures : [], offline: true };
  try {
    const res = await fetch(
      `${BASE}/movie/popular?language=${encodeURIComponent(language)}&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      },
    );
    if (!res.ok) throw new Error(`TMDB ${res.status}`);
    const json = await res.json();
    return { movies: (json.results ?? []).map(normalize), offline: false };
  } catch {
    return { movies: page === 1 ? fixtures : [], offline: true };
  }
}
export function imageUrl(path: string | null, size: "w342" | "w780" = "w342") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
