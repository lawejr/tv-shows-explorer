import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function Poster(props: Props) {
  const { imageProps, setImageElement, display } = usePresenter(props);

  return (
    <span className={display.className} aria-busy={display.isLoading}>
      <img ref={setImageElement} {...imageProps} alt={props.alt} className={display.imageClassName} />
      {display.isLoading && (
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
      {display.isError && (
        <span className={styles.loader} role="img" aria-label={display.errorLabel}>
          <span className={styles.caption}>No cover</span>
        </span>
      )}
    </span>
  );
}
