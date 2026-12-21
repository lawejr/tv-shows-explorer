import { usePresenter } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function DeveloperPanel() {
  const presenter = usePresenter();

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        popoverTarget={presenter.popoverId}
        aria-label="Панель разработчика"
      >
        <span aria-hidden="true">⚙</span>
      </button>
      <section id={presenter.popoverId} popover="auto" className={styles.panel} aria-label="Панель разработчика">
        <label className={styles.setting}>
          Карточки Blu-ray
          <span className={styles.switch}>
            <input
              type="checkbox"
              role="switch"
              className={styles.control}
              checked={presenter.enabled}
              disabled={presenter.isPending}
              onChange={presenter.onChange}
            />
            <span className={styles.track} aria-hidden="true" />
          </span>
        </label>
        {presenter.isError && <p role="alert">Не удалось изменить оформление. Попробуйте ещё раз.</p>}
      </section>
    </>
  );
}
