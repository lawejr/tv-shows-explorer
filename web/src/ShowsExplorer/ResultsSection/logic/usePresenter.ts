import { useState } from "react";
import { useShowSearch } from "@/hooks/shows/useShowSearch";
import type { Show } from "@/models/show";

export interface Props {
  onAddFavorite: (show: Show) => void;
  onRemoveFavorite: (show: Show) => void;
}

export function usePresenter(props: Props) {
  const { matches, searchState, meta, isLoading, resultKey } = useShowSearch();
  const [selection, setSelection] = useState<{ searchState: typeof searchState; id: number } | null>(null);
  const selectedId = selection?.searchState === searchState ? selection.id : null;

  return {
    ...props,
    shows: matches,
    selectedShow: matches.find((show) => show.id === selectedId) ?? null,
    page: meta?.page ?? 1,
    isSearching: isLoading && matches.length > 0,
    resultKey,
    onSelect: (id: number) => setSelection({ searchState, id }),
  };
}
