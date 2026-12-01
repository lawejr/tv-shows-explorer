import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { SearchShowsParams } from "@/api/shows";
import { showsQueryOptions } from "@/ShowsExplorer/logic/queries/showsQueryOptions";
import { useDebouncedValue } from "./useDebouncedValue";

export function useShowSearch({ query: queryText, genre, page, pageSize }: SearchShowsParams) {
  const term = queryText.trim();
  const debouncedTerm = useDebouncedValue(term, 300);
  const queryParams = useMemo(
    () => ({
      genre,
      page,
      pageSize,
      query: debouncedTerm,
    }),
    [debouncedTerm, genre, page, pageSize],
  );
  const query = useQuery({
    ...showsQueryOptions(queryParams),
    enabled: Boolean(debouncedTerm),
    placeholderData: keepPreviousData,
  });

  const search = term ? query.data : undefined;
  const result = search?.result;
  const isError = Boolean(term && term === debouncedTerm && query.isError);

  return {
    matches: result?.shows ?? [],
    genres: result?.genres ?? [],
    meta: result?.meta ?? null,
    visibleGenre: search?.params.genre ?? genre,
    isError,
    isLoading: Boolean(term && (term !== debouncedTerm || query.isFetching)),
    resultKey: result
      ? `${queryParams.query}-${queryParams.genre}-${result.meta.page}-${query.dataUpdatedAt}`
      : "empty",
    onRetry: () => query.refetch(),
  };
}
