import { useEffect, useMemo } from "react";
import type { MouseEvent } from "react";
import type { Show } from "@/models/show";
import { useFavoritesPending } from "../../hooks/useFavoritesPending";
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
