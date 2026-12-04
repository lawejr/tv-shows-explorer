import { useState } from "react";
import { useAddFavorite } from "./hooks/useAddFavorite";
import { useRemoveFavorite } from "./hooks/useRemoveFavorite";
import { useToast } from "./hooks/useToast";

export function usePresenter() {
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const toast = useToast();
  const onError = () => toast.showToast("Не удалось изменить избранное");
  const add = useAddFavorite(() => toast.showToast("Добавлено в избранное"), onError);
  const remove = useRemoveFavorite(
    (show) => toast.showToast("Удалено из избранного", { label: "Вернуть", onClick: () => add.mutate(show) }),
    onError,
  );
  return {
    onAddFavorite: add.mutate,
    onRemoveFavorite: remove.mutate,
    favoritesOpen,
    toastNotifications: toast.notifications,
    onDismissToast: toast.dismiss,
    onRemoveToast: toast.remove,
    onToggleFavorites: () => setFavoritesOpen((value) => !value),
  };
}
