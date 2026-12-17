import { useState } from "react";
import { useSession } from "@/hooks/useSession";
import { useFavoritesCount } from "./hooks/useFavoritesCount";
import { useLogout } from "./hooks/useLogout";

export function usePresenter() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { session, verificationPending } = useSession();
  const count = useFavoritesCount();
  const logout = useLogout(session?.id ?? null);
  const leaving = Boolean(session?.ending || logout.isPending);

  return {
    account: session ? { email: session.user.email } : null,
    verificationPending,
    loginOpen,
    onOpenLogin: () => setLoginOpen(true),
    onCloseLogin: () => setLoginOpen(false),
    favoriteLabel: count.isError
      ? "Избранное (ошибка)"
      : count.data === undefined
        ? "Избранное (…)"
        : `Избранное (${count.data})`,
    leaving,
    logoutLabel: leaving ? "Выходим…" : "Выйти",
    logoutError: logout.isError,
    onLogout: () => {
      if (session && !leaving) {
        logout.mutate(session.id);
      }
    },
  };
}
