import { useState } from "react";
import { useSession } from "@/hooks/useSession";
import { useAddFavorite } from "./hooks/useAddFavorite";
import { useRemoveFavorite } from "./hooks/useRemoveFavorite";
import { useToast } from "./hooks/useToast";

export function usePresenter() {
  const [openForSession, setOpenForSession] = useState<number | null>(null);
  const { session } = useSession();
  const toast = useToast(session?.id ?? null);
  const onError = () => toast.showToast("Не удалось изменить избранное");
  const add = useAddFavorite(() => toast.showToast("Добавлено в избранное"), onError);
  const remove = useRemoveFavorite(
    (show) => toast.showToast("Удалено из избранного", { label: "Вернуть", onClick: () => add(show) }),
    onError,
  );
  return {
    onAddFavorite: add,
    onRemoveFavorite: remove,
    favoritesOpen: session !== null && !session.ending && openForSession === session.id,
    toastNotifications: toast.notifications,
    onDismissToast: toast.dismiss,
    onRemoveToast: toast.remove,
    onToggleFavorites: () => {
      if (session && !session.ending) {
        setOpenForSession((current) => (current === session.id ? null : session.id));
      }
    },
  };
}
