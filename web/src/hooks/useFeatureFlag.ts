import { useQuery } from "@tanstack/react-query";
import { useCallback } from "react";
import { featureFlagsQueryOptions } from "../queries/featureFlagsQueryOptions";

export function useFeatureFlag(name: string, refetchInterval?: number) {
  const select = useCallback((flags: Record<string, boolean>) => flags[name] === true, [name]);
  const { data } = useQuery({
    ...featureFlagsQueryOptions,
    select,
    refetchInterval,
    refetchIntervalInBackground: true,
  });
  return data ?? false;
}
