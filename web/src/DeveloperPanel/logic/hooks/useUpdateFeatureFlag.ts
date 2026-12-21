import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFeatureFlag } from "../tasks/updateFeatureFlag";

export function useUpdateFeatureFlag(name: string) {
  const client = useQueryClient();
  return useMutation({
    scope: { id: "featureFlags" },
    mutationFn: (enabled: boolean) => updateFeatureFlag(client, name, enabled),
  });
}
