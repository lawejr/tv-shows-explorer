import type { Show } from "@/models/show";
import { usePresenter } from "./logic/usePresenter";
import { ShowDetails } from "./ShowDetails";
import { ShowsList } from "./ShowsList";
import styles from "./styles.module.css";

interface Props {
  onAddFavorite: (show: Show) => void;
  onRemoveFavorite: (show: Show) => void;
}

export function ResultsSection(props: Props) {
  const presenter = usePresenter();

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
        onAddFavorite={props.onAddFavorite}
        onRemoveFavorite={props.onRemoveFavorite}
      />
    </section>
  );
}
