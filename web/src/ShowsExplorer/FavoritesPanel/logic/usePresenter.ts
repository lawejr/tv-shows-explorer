import { useMemo } from "react";
import type { MouseEvent } from "react";
import type { Show } from "@/models/show";
import { useFavoritesPending } from "../../hooks/useFavoritesPending";
import { useEscape } from "./hooks/useEscape";
import { useFavoritesList } from "./hooks/useFavoritesList";

export interface Props {
  onClose: () => void;
  onRemoveFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  const { onClose, onRemoveFavorite } = props;
  const query = useFavoritesList();
  const pending = useFavoritesPending();
  const shows = query.data;

  useEscape(onClose);

  const items = useMemo(
    () =>
      (shows ?? []).map((show) => ({
        show,
        onRemove: () => onRemoveFavorite(show),
      })),
    [shows, onRemoveFavorite],
  );

  return {
    items,
    removeDisabled: pending || query.isError,
    isLoading: query.isPending,
    hasData: shows !== undefined,
    isError: query.isError,
    onRetry: () => query.refetch(),
    onOverlayClick: (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
  };
}
