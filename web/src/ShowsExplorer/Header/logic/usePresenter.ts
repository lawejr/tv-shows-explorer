import { useFavoritesCount } from "@/ShowsExplorer/logic/hooks/useFavoritesCount";

export interface Props {
  onToggleFavorites: () => void;
}

export function usePresenter(props: Props) {
  const count = useFavoritesCount();
  return {
    title: "Последний сеанс",
    subtitle: "Видеопрокат на углу · Vhs / Dvd · с 1994",
    favoriteLabel: count.isError
      ? "Избранное (ошибка)"
      : count.data === undefined
        ? "Избранное (…)"
        : `Избранное (${count.data})`,
    onToggleFavorites: props.onToggleFavorites,
  };
}
