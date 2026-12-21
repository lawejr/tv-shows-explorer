import { useFeatureFlag } from "@/hooks/useFeatureFlag";
import { useSession } from "@/hooks/useSession";
import { newBlueRayDesignFlag } from "@/models/featureFlags";
import type { Show } from "@/models/show";
import { useFavoritesPending } from "../../../hooks/useFavoritesPending";
import styles from "../styles.module.css";
import { useFavoriteIds } from "./hooks/useFavoriteIds";

export interface Props {
  shows: Show[];
  selectedShow: Show | null;
  page: number;
  isSearching: boolean;
  resultKey: string;
  onSelect: (id: number) => void;
  onAddFavorite: (show: Show) => void;
  onRemoveFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  const { session } = useSession();
  const bluRay = useFeatureFlag(newBlueRayDesignFlag);
  const favorites = useFavoriteIds();
  const pending = useFavoritesPending();
  const favoriteDisabled = !session || session.ending || pending || favorites.isPending || favorites.isError;
  return {
    favoriteError: Boolean(session && !session.ending && favorites.isError),
    onRetryFavorites: () => favorites.refetch(),
    hasShows: props.shows.length > 0,
    status: props.isSearching ? "Ищем новую подборку…" : "Выберите сериал — посмотрите на экране",
    tapeShelfClassName: `${styles["tape-shelf"]} ${props.isSearching ? styles.searching : ""}`,
    items: props.shows.map((show, index) => ({
      show,
      bluRay,
      index,
      number: (props.page - 1) * 3 + index + 1,
      selected: props.selectedShow?.id === show.id,
      onSelect: props.onSelect,
      isFavorite: favorites.data?.has(show.id) ?? false,
      favoriteDisabled,
      onToggleFavorite: () => {
        if (favoriteDisabled) {
          return;
        }
        const changeFavorite = favorites.data?.has(show.id) ? props.onRemoveFavorite : props.onAddFavorite;
        changeFavorite(show);
      },
    })),
    slots: [
      {
        number: "01",
        label: "Ваша",
      },
      {
        number: "02",
        label: "Будущая",
      },
      {
        number: "03",
        label: "Коллекция",
      },
    ],
  };
}
