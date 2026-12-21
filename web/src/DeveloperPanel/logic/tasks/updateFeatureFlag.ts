import type { QueryClient } from "@tanstack/query-core";
import { postFeatureFlag } from "@/api/featureFlags";
import { featureFlagsKey } from "@/core/query/keys/featureFlags";

export async function updateFeatureFlag(client: QueryClient, name: string, enabled: boolean) {
  const filter = { queryKey: featureFlagsKey, exact: true } as const;

  await client.cancelQueries(filter);
  try {
    const flags = await postFeatureFlag(name, enabled);
    await client.cancelQueries(filter);
    client.setQueryData(featureFlagsKey, flags);
  } catch (error) {
    await client.invalidateQueries(filter, { cancelRefetch: true }).catch(() => undefined);
    throw error;
  }
}
