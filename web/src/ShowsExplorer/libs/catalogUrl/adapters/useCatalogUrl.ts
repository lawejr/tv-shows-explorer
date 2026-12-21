import { useMemo } from "react";
import { useLocation, useSearchParams } from "react-router";
import { readSearchParams, writeSearchParams } from "../core/searchParams";

export function useCatalogUrl() {
  const { key: locationKey } = useLocation();
  const [search, setSearchParams] = useSearchParams();
  const params = useMemo(() => readSearchParams(search), [search]);

  function commit(next: typeof params) {
    const updated = writeSearchParams(search, next);
    if (updated.toString() !== search.toString()) {
      setSearchParams(updated);
    }
  }

  return { params, locationKey, commit };
}
