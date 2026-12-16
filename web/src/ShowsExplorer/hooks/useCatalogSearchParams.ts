import { useMemo } from "react";
import { useLocation, useSearchParams } from "react-router";
import { useSearchDraft } from "@/stores/showSearch";

function readSearchParams(search: URLSearchParams) {
  const query = (search.get("q") ?? "").trim().slice(0, 100);
  const rawPage = search.get("page") ?? "";
  const page = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;

  return {
    query,
    genre: query ? search.get("genre")?.trim() || null : null,
    page: query && Number.isSafeInteger(page) ? page : 1,
    pageSize: 3,
  };
}

export function useCatalogSearchParams() {
  const { key: locationKey } = useLocation();
  const [search, setSearchParams] = useSearchParams();
  const params = useMemo(() => readSearchParams(search), [search]);
  const draft = useSearchDraft(locationKey);
  const query = draft ?? params.query;

  function commit(next: typeof params) {
    const updated = new URLSearchParams(search);
    for (const [key, value] of [
      ["q", next.query],
      ["genre", next.query ? next.genre : null],
      ["page", next.query && next.page > 1 ? String(next.page) : null],
    ] as const) {
      if (value) {
        updated.set(key, value);
      } else {
        updated.delete(key);
      }
    }
    if (updated.toString() !== search.toString()) {
      setSearchParams(updated);
    }
  }

  return { params, query, locationKey, commit };
}
