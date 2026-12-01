import { queryOptions } from "@tanstack/react-query";
import type { SearchShowsParams } from "@/api/shows/types";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { searchShows } from "@/ShowsExplorer/logic/tasks/searchShows";

export const showsQueryOptions = (params: SearchShowsParams) =>
  queryOptions({
    queryKey: ["shows", "search", params] as const,
    queryFn: ({ signal }) => searchShows(params, signal),
    ...defaultQueryOptions,
  });
