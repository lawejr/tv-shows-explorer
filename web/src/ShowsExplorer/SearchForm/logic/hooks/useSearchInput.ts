import { useLayoutEffect, useRef } from "react";
import { useCatalogSearchParams } from "../../../hooks/useCatalogSearchParams";
import { clearSearchDraft, setSearchDraft } from "../../../stores/showSearch";

export function useSearchInput() {
  const { params, query, locationKey, commit } = useCatalogSearchParams();
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useLayoutEffect(
    () => () => {
      clearTimeout(timerRef.current);
      clearSearchDraft(locationKey);
    },
    [locationKey],
  );

  function setQuery(value: string) {
    clearTimeout(timerRef.current);
    const input = value.slice(0, 100);
    const term = input.trim();
    const next = { ...params, query: term, genre: null, page: 1 };

    setSearchDraft(locationKey, input);
    if (!term) {
      commit(next);
    } else if (term !== params.query) {
      timerRef.current = setTimeout(() => commit(next), 300);
    }
  }

  return { query, setQuery };
}
