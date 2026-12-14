import { useState } from "react";
import { useSession } from "../../logic";
import { useAddFavorite } from "./hooks/useAddFavorite";
import { useRemoveFavorite } from "./hooks/useRemoveFavorite";
import { useToast } from "./hooks/useToast";

export function usePresenter() {
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const { session } = useSession();
  const toast = useToast();
  const onError = () => toast.showToast("Не удалось изменить избранное");
  const add = useAddFavorite(() => toast.showToast("Добавлено в избранное"), onError);
  const remove = useRemoveFavorite(
    (show) => toast.showToast("Удалено из избранного", { label: "Вернуть", onClick: () => add(show) }),
    onError,
  );
  return {
    onAddFavorite: add,
    onRemoveFavorite: remove,
    favoritesOpen: favoritesOpen && session !== null && !session.ending,
    toastNotifications: toast.notifications,
    onDismissToast: toast.dismiss,
    onRemoveToast: toast.remove,
    onToggleFavorites: () => {
      if (session && !session.ending) {
        setFavoritesOpen((value) => !value);
      }
    },
  };
}
