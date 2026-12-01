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
        {presenter.hasResults ? (
          <ResultsControls
            genres={presenter.genres}
            genre={presenter.genre}
            count={presenter.count}
            page={presenter.page}
            pages={presenter.pages}
            nextPage={presenter.nextPage}
            resultKey={presenter.resultKey}
            onGenreChange={presenter.onGenreChange}
            onPageChange={presenter.onPageChange}
          />
        ) : (
          <div className={styles.status} role="status">
            {presenter.status}
            {presenter.isError && (
              <button type="button" onClick={presenter.onRetry}>
                Повторить запрос
              </button>
            )}
            <span>Введите название внизу или выберите один из примеров</span>
          </div>
        )}
      </div>
      <ResultsSection
        shows={presenter.current}
        selectedShow={presenter.selectedShow}
        page={presenter.page}
        isSearching={presenter.isSearching}
        resultKey={presenter.resultKey}
        onSelect={presenter.onSelect}
        onAddFavorite={presenter.onAddFavorite}
        onRemoveFavorite={presenter.onRemoveFavorite}
      />
      <SearchForm query={presenter.query} onSearch={presenter.onSearch} />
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
