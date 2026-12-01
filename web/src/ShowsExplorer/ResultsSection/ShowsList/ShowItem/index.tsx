import { Poster } from "@/ShowsExplorer/components/Poster";
import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function ShowItem(props: Props) {
  const presenter = usePresenter(props);

  return (
    <div className={presenter.className} style={presenter.style}>
      <button
        type="button"
        className={styles.selectButton}
        aria-label={presenter.label}
        aria-pressed={presenter.selected}
        onClick={presenter.onClick}
      >
        <span className={styles["vhs-spine"]} aria-hidden="true">
          {presenter.show.title}
        </span>
        <span className={styles["vhs-front"]}>
          <Poster key={presenter.show.poster} src={presenter.show.poster} alt="" className={styles.poster} />
          <span className={styles["vhs-format"]}>
            Vhs
            <b>Стерео</b>
          </span>
        </span>
        <span className={styles["tape-tag"]}>{presenter.tag}</span>
      </button>
      <button
        type="button"
        className={styles.favoriteButton}
        aria-label={presenter.isFavorite ? "Удалить из избранного" : "Добавить в избранное"}
        aria-pressed={presenter.isFavorite}
        disabled={presenter.favoriteDisabled}
        onClick={presenter.onToggleFavorite}
      >
        ★
      </button>
    </div>
  );
}
