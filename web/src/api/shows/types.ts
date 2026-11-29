import type { Show } from "@/models/show";

export interface SearchMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  nextPage: number | null;
}

export interface SearchShowsParams {
  query: string;
  genre: string | null;
  page: number;
  pageSize: number;
}

export interface SearchShowsResult {
  shows: Show[];
  genres: string[];
  meta: SearchMeta;
}

export interface SearchQueryData {
  params: SearchShowsParams;
  result: SearchShowsResult;
}
