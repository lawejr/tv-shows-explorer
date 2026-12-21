import { useFeatureFlag } from "@/hooks/useFeatureFlag";
import { useSession } from "@/hooks/useSession";
import { developerPanelFlag } from "@/models/featureFlags";

export function usePresenter() {
  const { verificationFailed, retryVerification } = useSession();
  const showDeveloperPanel = useFeatureFlag(developerPanelFlag, 60_000);
  return { showDeveloperPanel, verificationFailed, onRetrySession: () => void retryVerification() };
}
