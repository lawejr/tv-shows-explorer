import type { SearchMeta, SearchShowsParams } from "@/api/shows/types";
import type { Show } from "@/models/show";

export interface SearchShowsResult {
  shows: Show[];
  genres: string[];
  meta: SearchMeta;
}
export interface SearchQueryData {
  params: SearchShowsParams;
  result: SearchShowsResult;
}
