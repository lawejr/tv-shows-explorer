import { usePresenter } from "./logic/usePresenter";
import styles from "./styles.module.css";

interface Props {
  onToggleFavorites: () => void;
}

export function Header({ onToggleFavorites }: Props) {
  const { favoriteLabel } = usePresenter();

  return (
    <header className={styles["room-sign"]}>
      <div>
        <h1 className={styles.neon}>Последний сеанс</h1>
        <small>Видеопрокат на углу · Vhs / Dvd · с 1994</small>
      </div>
      <span className={styles["room-caption"]}>◉ Открыто до последнего зрителя</span>
      <button className={styles.favoriteButton} type="button" onClick={onToggleFavorites}>
        {favoriteLabel}
      </button>
    </header>
  );
}
