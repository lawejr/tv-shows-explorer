import { queryOptions } from "@tanstack/react-query";
import { requestJson } from "@/api/client";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { parseSearchShowsResponse } from "./parseSearchShowsResponse";
import type { SearchQueryData, SearchShowsParams, SearchShowsResult } from "./types";

export async function fetchShows(params: SearchShowsParams, signal: AbortSignal): Promise<SearchShowsResult> {
  const searchParams = new URLSearchParams({
    q: params.query,
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
  });
  if (params.genre !== null) {
    searchParams.set("genre", params.genre);
  }

  const data = await requestJson(`/shows?${searchParams}`, parseSearchShowsResponse, { signal });

  return {
    shows: data.items,
    genres: data.genres,
    meta: data.meta,
  };
}

export const showsQueryOptions = (params: SearchShowsParams) =>
  queryOptions({
    queryKey: ["shows", "search", params] as const,
    queryFn: async ({ signal }): Promise<SearchQueryData> => ({
      params,
      result: await fetchShows(params, signal),
    }),
    ...defaultQueryOptions,
  });

export type { SearchShowsParams } from "./types";
