import { requestJson } from "@/api/client";
import { parseSearchShowsResponse } from "./parseSearchShowsResponse";
import type { SearchShowsParams, SearchShowsResponse } from "./types";

export async function fetchShows(params: SearchShowsParams, signal: AbortSignal): Promise<SearchShowsResponse> {
  const searchParams = new URLSearchParams({
    q: params.query,
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
  });
  if (params.genre !== null) {
    searchParams.set("genre", params.genre);
  }

  return requestJson(`/shows?${searchParams}`, parseSearchShowsResponse, { signal });
}

export type { SearchShowsParams } from "./types";
