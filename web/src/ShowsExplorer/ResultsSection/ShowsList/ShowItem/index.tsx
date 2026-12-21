import { Poster } from "../../../components/Poster";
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
        aria-pressed={props.selected}
        onClick={presenter.onClick}
      >
        {props.bluRay ? (
          <span className={styles.cover}>
            <span className={styles.format} aria-hidden="true">
              Blu-ray
            </span>
            <Poster key={props.show.poster} src={props.show.poster} alt="" className={styles.artwork} />
            <strong className={styles.title}>{props.show.title}</strong>
            <span className={styles.details}>
              <span>{presenter.tag}</span>
              <span>{presenter.rating}</span>
            </span>
          </span>
        ) : (
          <>
            <span className={styles["vhs-spine"]} aria-hidden="true">
              {props.show.title}
            </span>
            <span className={styles["vhs-front"]}>
              <Poster key={props.show.poster} src={props.show.poster} alt="" className={styles.poster} />
              <span className={styles["vhs-format"]}>
                Vhs
                <b>Стерео</b>
              </span>
            </span>
            <span className={styles["tape-tag"]}>{presenter.tag}</span>
          </>
        )}
      </button>
      <button
        type="button"
        className={styles.favoriteButton}
        aria-label={presenter.favoriteLabel}
        aria-pressed={props.isFavorite}
        disabled={props.favoriteDisabled}
        onClick={props.onToggleFavorite}
      >
        ★
      </button>
    </div>
  );
}
