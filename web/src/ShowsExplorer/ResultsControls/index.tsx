import { usePresenter } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function ResultsControls() {
  const presenter = usePresenter();

  if (!presenter.hasResults) {
    return (
      <div className={styles.status} role="status">
        {presenter.status}
        {presenter.isError && (
          <button type="button" onClick={() => presenter.onRetry()}>
            Повторить запрос
          </button>
        )}
        <span>Введите название внизу или выберите один из примеров</span>
      </div>
    );
  }

  return (
    <div className={styles["room-controls"]}>
      <div className={styles["room-genres"]} role="group" aria-label="Жанры">
        {presenter.genres.map((item) => (
          <button type="button" key={item.value} style={item.style} aria-pressed={item.selected} onClick={item.onClick}>
            {item.label}
          </button>
        ))}
      </div>
      <nav className={styles["room-pages"]} aria-label="Страницы результатов">
        <span role="status">{presenter.countLabel}</span>
        <button type="button" disabled={presenter.first} onClick={presenter.previous} aria-label="Предыдущая страница">
          ←
        </button>
        {presenter.pages.map((item) => (
          <button
            type="button"
            key={item.value}
            aria-current={item.current ? "page" : undefined}
            onClick={item.onClick}
            aria-label={item.label}
          >
            {item.value}
          </button>
        ))}
        <button type="button" disabled={presenter.last} onClick={presenter.next} aria-label="Следующая страница">
          →
        </button>
      </nav>
    </div>
  );
}
