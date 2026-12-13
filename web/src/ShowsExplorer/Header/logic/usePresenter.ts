import { useFavoritesCount } from "./hooks/useFavoritesCount";

export function usePresenter() {
  const count = useFavoritesCount();
  return {
    favoriteLabel: count.isError
      ? "Избранное (ошибка)"
      : count.data === undefined
        ? "Избранное (…)"
        : `Избранное (${count.data})`,
  };
}
