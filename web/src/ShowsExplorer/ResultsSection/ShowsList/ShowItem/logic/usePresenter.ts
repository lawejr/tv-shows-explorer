import type { CSSProperties } from "react";
import type { Show } from "@/models/show";
import styles from "../styles.module.css";

export interface Props {
  show: Show;
  bluRay: boolean;
  index: number;
  number: number;
  selected: boolean;
  onSelect: (id: number) => void;
  isFavorite: boolean;
  favoriteDisabled: boolean;
  onToggleFavorite: () => void;
}
export function usePresenter(props: Props) {
  const year = props.show.premiered?.slice(0, 4) ?? "—";
  const rating = props.show.rating?.toFixed(1) ?? "—";
  return {
    rating: `★ ${rating}`,

    className: `${styles["vhs-case"]} ${props.bluRay ? styles.bluRay : ""} ${props.selected ? styles.selected : ""}`,
    style: {
      "--lean": `${(props.index - 1) * 3}deg`,
      "--entry-delay": `${props.index * 70}ms`,
    } as CSSProperties,
    label: props.bluRay ? `Открыть карточку ${props.show.title}` : `Достать кассету ${props.show.title}`,
    tag: props.bluRay ? year : `${String(props.number).padStart(2, "0")} / ${year}`,
    onClick: () => props.onSelect(props.show.id),
    favoriteLabel: props.isFavorite ? "Удалить из избранного" : "Добавить в избранное",
  };
}
