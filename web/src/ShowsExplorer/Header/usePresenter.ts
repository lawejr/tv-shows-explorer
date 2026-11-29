export interface Props {
  favoriteCount: number;
  onToggleFavorites: () => void;
}

export function usePresenter(props: Props) {
  return {
    title: "Последний сеанс",
    subtitle: "Видеопрокат на углу · Vhs / Dvd · с 1994",
    favoriteCount: props.favoriteCount,
    onToggleFavorites: props.onToggleFavorites,
  };
}
