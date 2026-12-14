import { useSession } from "./hooks/useSession";

export function usePresenter() {
  const { verificationFailed, retryVerification } = useSession();
  return { verificationFailed, onRetrySession: () => void retryVerification() };
}
