import { developerPanelFlag, newBlueRayDesignFlag } from '../models/featureFlags.js'

export function createFeatureFlagStore() {
  const flags = new Map<string, boolean>([
    [newBlueRayDesignFlag, false],
    [developerPanelFlag, true],
  ])

  return {
    snapshot: () => Object.fromEntries(flags),
    set(name: string, enabled: boolean) {
      flags.set(name, enabled)
    },
  }
}

export type FeatureFlagStore = ReturnType<typeof createFeatureFlagStore>
