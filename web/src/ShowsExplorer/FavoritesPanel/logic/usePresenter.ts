import { useEffect, useMemo } from "react";
import type { MouseEvent } from "react";
import type { Show } from "@/models/show";
import { useFavoritesList } from "@/ShowsExplorer/logic/hooks/useFavoritesList";
import { useFavoritesPending } from "@/ShowsExplorer/logic/hooks/useFavoritesPending";

export interface Props {
  onClose: () => void;
  onRemoveFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  const { onClose, onRemoveFavorite } = props;
  const query = useFavoritesList();
  const pending = useFavoritesPending();
  const shows = query.data;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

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
    pending,
    isLoading: query.isPending,
    hasData: shows !== undefined,
    isError: query.isError,
    onRetry: () => query.refetch(),
    onClose,
    onOverlayClick: (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
  };
}
