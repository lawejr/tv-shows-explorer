import { queryOptions } from "@tanstack/react-query";
import { defaultQueryOptions } from "@/core/query/createQueryClient";
import { favoritesQueryKey } from "@/core/query/keys/favorites";
import { getFavorites } from "@/tasks/favorites/getFavorites";

export const favoritesQueryOptions = () =>
  queryOptions({ queryKey: favoritesQueryKey, queryFn: ({ signal }) => getFavorites(signal), ...defaultQueryOptions });
