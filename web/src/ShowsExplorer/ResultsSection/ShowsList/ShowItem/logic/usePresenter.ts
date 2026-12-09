import type { CSSProperties } from "react";
import type { Show } from "@/models/show";
import styles from "../styles.module.css";

export interface Props {
  show: Show;
  index: number;
  number: number;
  selected: boolean;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  favoriteDisabled: boolean;
  onToggleFavorite: () => void;
}
export function usePresenter(props: Props) {
  return {
    className: `${styles["vhs-case"]} ${props.selected ? styles.selected : ""}`,
    style: {
      "--lean": `${(props.index - 1) * 3}deg`,
      "--entry-delay": `${props.index * 70}ms`,
    } as CSSProperties,
    label: `Достать кассету ${props.show.title}`,
    tag: `${String(props.number).padStart(2, "0")} / ${props.show.premiered?.slice(0, 4) ?? "—"}`,
    onClick: () => props.onSelect(props.show.id),
    favoriteLabel: props.isFavorite ? "Удалить из избранного" : "Добавить в избранное",
  };
}
