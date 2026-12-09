import { Toast } from "./components/Toast";
import { FavoritesPanel } from "./FavoritesPanel";
import { Header } from "./Header";
import { usePresenter } from "./logic/usePresenter";
import { ResultsControls } from "./ResultsControls";
import { ResultsSection } from "./ResultsSection";
import { SearchForm } from "./SearchForm";
import styles from "./styles.module.css";

export function ShowsExplorer() {
  const presenter = usePresenter();

  return (
    <main className={styles.room}>
      <Header onToggleFavorites={presenter.onToggleFavorites} />
      {presenter.favoritesOpen && (
        <FavoritesPanel onClose={presenter.onToggleFavorites} onRemoveFavorite={presenter.onRemoveFavorite} />
      )}
      <div className={styles.resultsToolbar}>
        <ResultsControls />
      </div>
      <ResultsSection onAddFavorite={presenter.onAddFavorite} onRemoveFavorite={presenter.onRemoveFavorite} />
      <SearchForm />
      <Toast
        notifications={presenter.toastNotifications}
        onDismiss={presenter.onDismissToast}
        onRemove={presenter.onRemoveToast}
      />
      <p className={styles.demoNote}>
        Данные сериалов —
        <a href="https://www.tvmaze.com/" target="_blank" rel="noreferrer">
          TVmaze
        </a>
      </p>
    </main>
  );
}
