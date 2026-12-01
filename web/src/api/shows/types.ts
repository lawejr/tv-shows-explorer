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

export interface SearchShowsResponse {
  items: Show[];
  genres: string[];
  meta: SearchMeta;
}
