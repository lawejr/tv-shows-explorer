import { useId } from "react";
import type { ChangeEvent } from "react";
import { useFeatureFlag } from "@/hooks/useFeatureFlag";
import { newBlueRayDesignFlag } from "@/models/featureFlags";
import { useUpdateFeatureFlag } from "./hooks/useUpdateFeatureFlag";

export function usePresenter() {
  const popoverId = useId();
  const enabled = useFeatureFlag(newBlueRayDesignFlag);
  const { mutate, isPending, isError } = useUpdateFeatureFlag(newBlueRayDesignFlag);
  return {
    popoverId,
    enabled,
    isPending,
    isError,
    onChange: (event: ChangeEvent<HTMLInputElement>) => mutate(event.currentTarget.checked),
  };
}
