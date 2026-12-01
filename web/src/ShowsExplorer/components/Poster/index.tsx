import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function Poster(props: Props) {
  const { imageProps, setImageElement, status } = usePresenter(props);

  return (
    <span className={`${styles.poster} ${props.className ?? ""}`} aria-busy={status === "loading"}>
      <img ref={setImageElement} {...imageProps} className={status !== "loaded" ? styles.hidden : styles.image} />
      {status === "loading" && (
        <span className={styles.loader} role="status" aria-label="Загрузка обложки">
          <span className={styles.cassette} aria-hidden="true">
            <i />
            <span />
            <i />
          </span>
          <span className={styles.caption} aria-hidden="true">
            Loading
          </span>
        </span>
      )}
      {status === "error" && (
        <span className={styles.loader} role="img" aria-label={props.alt || "Обложка недоступна"}>
          <span className={styles.caption}>No cover</span>
        </span>
      )}
    </span>
  );
}
