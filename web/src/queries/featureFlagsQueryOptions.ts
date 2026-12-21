import { queryOptions } from "@tanstack/react-query";
import { featureFlagsKey } from "@/core/query/keys/featureFlags";
import { getFeatureFlags } from "../tasks/getFeatureFlags";

export const featureFlagsQueryOptions = queryOptions({
  queryKey: featureFlagsKey,
  queryFn: ({ signal }) => getFeatureFlags(signal),
});
