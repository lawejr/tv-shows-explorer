import { Poster } from "@/ShowsExplorer/components/Poster";
import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function FavoritesPanel(props: Props) {
  const { items, onClose, onOverlayClick } = usePresenter(props);

  return (
    <div className={styles.overlay} onClick={onOverlayClick}>
      <aside className={styles.modal} aria-labelledby="favorites-title" aria-modal="true" role="dialog">
        <div className={styles.heading}>
          <h2 id="favorites-title">Избранное</h2>
          <button type="button" onClick={onClose}>
            Закрыть
          </button>
        </div>
        {items.length > 0 ? (
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.show.id} className={styles.item}>
                <Poster className={styles.poster} src={item.show.poster} alt={`Постер сериала ${item.show.title}`} />
                <div className={styles.info}>
                  <h3>{item.show.title}</h3>
                  <button type="button" onClick={item.onRemove}>
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>Здесь пока нет сериалов.</p>
        )}
      </aside>
    </div>
  );
}
