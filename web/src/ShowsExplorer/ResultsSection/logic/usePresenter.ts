import { useState } from "react";
import { useShowSearch } from "@/hooks/shows/useShowSearch";

export function usePresenter() {
  const { matches, searchState, meta, isLoading, resultKey } = useShowSearch();
  const [selection, setSelection] = useState<{ searchState: typeof searchState; id: number } | null>(null);
  const selectedId = selection?.searchState === searchState ? selection.id : null;

  return {
    shows: matches,
    selectedShow: matches.find((show) => show.id === selectedId) ?? null,
    page: meta?.page ?? 1,
    isSearching: isLoading && matches.length > 0,
    resultKey,
    onSelect: (id: number) => setSelection({ searchState, id }),
  };
}
