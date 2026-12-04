import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import { ShowDetails } from "./ShowDetails";
import { ShowsList } from "./ShowsList";
import styles from "./styles.module.css";

export function ResultsSection(props: Props) {
  const presenter = usePresenter(props);

  return (
    <section className={styles["rental-stage"]} aria-label="Полки видеопроката">
      <ShowDetails show={presenter.selectedShow} />
      <ShowsList
        shows={presenter.shows}
        selectedShow={presenter.selectedShow}
        page={presenter.page}
        isSearching={presenter.isSearching}
        resultKey={presenter.resultKey}
        onSelect={presenter.onSelect}
        onAddFavorite={presenter.onAddFavorite}
        onRemoveFavorite={presenter.onRemoveFavorite}
      />
    </section>
  );
}
