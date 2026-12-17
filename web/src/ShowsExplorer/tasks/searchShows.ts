import { fetchShows } from "@/api/shows";
import type { SearchShowsParams } from "@/api/shows/types";
import type { SearchQueryData } from "./searchTypes";

export async function searchShows(params: SearchShowsParams, signal: AbortSignal): Promise<SearchQueryData> {
  const data = await fetchShows(params, signal);
  return { params, result: { shows: data.items, genres: data.genres, meta: data.meta } };
}
