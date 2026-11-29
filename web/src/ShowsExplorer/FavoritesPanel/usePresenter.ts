import { useEffect, useMemo } from "react";
import type { MouseEvent } from "react";
import type { Show } from "@/models/show";

export interface Props {
  shows: Show[];
  onClose: () => void;
  onRemoveFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  const { shows, onClose, onRemoveFavorite } = props;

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
      shows.map((show) => ({
        show,
        onRemove: () => onRemoveFavorite(show),
      })),
    [shows, onRemoveFavorite],
  );

  return {
    items,
    onClose,
    onOverlayClick: (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
  };
}
