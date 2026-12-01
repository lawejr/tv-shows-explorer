import type { CSSProperties } from "react";
import type { Show } from "@/models/show";
import styles from "@/ShowsExplorer/ResultsSection/ShowsList/ShowItem/styles.module.css";

export interface Props {
  show: Show;
  index: number;
  number: number;
  selected: boolean;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  favoriteDisabled: boolean;
  onAddFavorite: (show: Show) => void;
  onRemoveFavorite: (show: Show) => void;
}
export function usePresenter(props: Props) {
  return {
    show: props.show,
    selected: props.selected,
    className: `${styles["vhs-case"]} ${props.selected ? styles.selected : ""}`,
    style: {
      "--tape": "#94a68a",
      "--lean": `${(props.index - 1) * 3}deg`,
      "--entry-delay": `${props.index * 70}ms`,
    } as CSSProperties,
    label: `Достать кассету ${props.show.title}`,
    tag: `${String(props.number).padStart(2, "0")} / ${props.show.premiered?.slice(0, 4) ?? "—"}`,
    onClick: () => props.onSelect(props.show.id),
    isFavorite: props.isFavorite,
    favoriteDisabled: props.favoriteDisabled,
    onToggleFavorite: () => {
      if (props.favoriteDisabled) {
        return;
      }
      if (props.isFavorite) {
        props.onRemoveFavorite(props.show);
      } else {
        props.onAddFavorite(props.show);
      }
    },
  };
}
