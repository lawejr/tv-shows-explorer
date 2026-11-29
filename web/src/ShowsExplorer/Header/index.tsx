import { usePresenter } from "./usePresenter";
import type { Props } from "./usePresenter";
import styles from "./styles.module.css";

export function Header(props: Props) {
  const presenter = usePresenter(props);

  return (
    <header className={styles["room-sign"]}>
      <div>
        <h1 className={styles.neon}>{presenter.title}</h1>
        <small>{presenter.subtitle}</small>
      </div>
      <span className={styles["room-caption"]}>◉ Открыто до последнего зрителя</span>
      <button className={styles.favoriteButton} type="button" onClick={presenter.onToggleFavorites}>
        Избранное ({presenter.favoriteCount})
      </button>
    </header>
  );
}
