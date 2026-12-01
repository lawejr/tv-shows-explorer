import type { Show } from "@/models/show";
import styles from "@/ShowsExplorer/ResultsSection/ShowsList/styles.module.css";

export interface Props {
  shows: Show[];
  selectedShow: Show | null;
  page: number;
  isSearching: boolean;
  resultKey: string;
  onSelect: (id: number) => void;
  favoriteIds: Set<number>;
  onToggleFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  return {
    hasShows: props.shows.length > 0,
    isSearching: props.isSearching,
    resultKey: props.resultKey,
    status: props.isSearching ? "Ищем новую подборку…" : "Выберите кассету — посмотрите на экране",
    tapeShelfClassName: `${styles["tape-shelf"]} ${props.isSearching ? styles.searching : ""}`,
    items: props.shows.map((show, index) => ({
      show,
      index,
      number: (props.page - 1) * 3 + index + 1,
      selected: props.selectedShow?.id === show.id,
      onSelect: props.onSelect,
      isFavorite: props.favoriteIds.has(show.id),
      onToggleFavorite: props.onToggleFavorite,
    })),
    slots: [
      {
        number: "01",
        label: "Ваша",
      },
      {
        number: "02",
        label: "Будущая",
      },
      {
        number: "03",
        label: "Коллекция",
      },
    ],
  };
}
