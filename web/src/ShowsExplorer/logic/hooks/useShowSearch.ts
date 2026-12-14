import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { Show } from "@/models/show";
import { showsQueryOptions } from "@/queries/shows/showsQueryOptions";
import { useCatalogSearchParams } from "./useCatalogSearchParams";

const emptyShows: Show[] = [];
const emptyGenres: string[] = [];

export function useShowSearch() {
  const { query, params, commit } = useCatalogSearchParams();
  const searchState = useMemo(() => ({ query, params }), [query, params]);
  const term = query.trim();
  const search = useQuery({
    ...showsQueryOptions(params),
    enabled: Boolean(term && params.query),
    placeholderData: keepPreviousData,
  });
  const data = term ? search.data : undefined;
  const result = data?.result;
  const isDebouncing = term !== params.query;

  return {
    query,
    searchState,
    commit,
    matches: result?.shows ?? emptyShows,
    genres: result?.genres ?? emptyGenres,
    meta: result?.meta ?? null,
    visibleGenre: data ? data.params.genre : params.genre,
    isError: Boolean(term && !isDebouncing && search.isError),
    isLoading: Boolean(term && (isDebouncing || search.isFetching)),
    resultKey: data ? JSON.stringify([data.params.query, data.params.genre, data.result.meta.page]) : "empty",
    onRetry: search.refetch,
  };
}
