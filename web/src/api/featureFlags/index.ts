import { requestJson } from "../client";

function parseFlags(value: unknown): Record<string, boolean> {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    !Object.values(value).every((flag) => typeof flag === "boolean")
  ) {
    throw new Error("Invalid feature flags response");
  }
  return value as Record<string, boolean>;
}

export function fetchFeatureFlags(signal: AbortSignal) {
  return requestJson("/feature-flags", parseFlags, { signal });
}

export function postFeatureFlag(name: string, enabled: boolean) {
  return requestJson(`/feature-flags/${encodeURIComponent(name)}`, parseFlags, {
    method: "POST",
    body: { enabled },
  });
}
