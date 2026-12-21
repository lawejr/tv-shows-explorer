import { fetchFeatureFlags } from "@/api/featureFlags";

export function getFeatureFlags(signal: AbortSignal) {
  return fetchFeatureFlags(signal);
}
