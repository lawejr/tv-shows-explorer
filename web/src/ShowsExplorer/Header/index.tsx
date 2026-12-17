import { usePresenter } from "./logic/usePresenter";
import { LoginModal } from "./LoginModal";
import styles from "./styles.module.css";

interface Props {
  onToggleFavorites: () => void;
}

export function Header({ onToggleFavorites }: Props) {
  const presenter = usePresenter();

  return (
    <header className={styles["room-sign"]}>
      <div>
        <h1 className={styles.neon}>Последний сеанс</h1>
        <small>Видеопрокат на углу · Vhs / Dvd · с 1994</small>
      </div>
      <span className={styles["room-caption"]}>◉ Открыто до последнего зрителя</span>
      <div className={styles.account}>
        {presenter.account ? (
          <>
            <div className={styles.actions}>
              <div className={styles.accountRow}>
                <span className={styles.email}>{presenter.account.email}</span>
                <button
                  className={styles.favoriteButton}
                  type="button"
                  onClick={onToggleFavorites}
                  disabled={presenter.leaving}
                >
                  {presenter.favoriteLabel}
                </button>
              </div>
              <button
                className={styles.favoriteButton}
                type="button"
                onClick={presenter.onLogout}
                disabled={presenter.leaving}
              >
                {presenter.logoutLabel}
              </button>
            </div>
            {presenter.logoutError && <p role="alert">Не удалось выйти. Попробуйте ещё раз.</p>}
          </>
        ) : presenter.verificationPending ? (
          <span role="status">Проверяем сессию…</span>
        ) : (
          <div className={styles.accountRow}>
            <span className={styles.loginHint}>Войдите, чтобы добавлять сериалы в избранное.</span>
            <button type="button" className={styles.favoriteButton} onClick={presenter.onOpenLogin}>
              Войти
            </button>
          </div>
        )}
      </div>
      {presenter.loginOpen && <LoginModal onClose={presenter.onCloseLogin} />}
    </header>
  );
}
