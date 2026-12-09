import { useSyncExternalStore } from "react";

type SearchState = {
  query: string;
  params: { query: string; genre: string | null; page: number; pageSize: number };
};

function readSearchState(): SearchState {
  const search = new URLSearchParams(window.location.search);
  const query = (search.get("q") ?? "").trim().slice(0, 100);
  const rawPage = search.get("page") ?? "";
  const page = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;
  return {
    query,
    params: {
      query,
      genre: query ? search.get("genre")?.trim() || null : null,
      page: query && Number.isSafeInteger(page) ? page : 1,
      pageSize: 3,
    },
  };
}

let state = readSearchState();
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update(next: SearchState) {
  if (
    next.query === state.query &&
    next.params.query === state.params.query &&
    next.params.genre === state.params.genre &&
    next.params.page === state.params.page &&
    next.params.pageSize === state.params.pageSize
  ) {
    return;
  }

  state = next;
  listeners.forEach((listener) => listener());
}

function commitSearch(next: SearchState) {
  const { query, genre, page } = next.params;
  const url = new URL(window.location.href);
  const previous = url.href;
  if (query) {
    url.searchParams.set("q", query);
  } else {
    url.searchParams.delete("q");
  }
  if (query && genre) {
    url.searchParams.set("genre", genre);
  } else {
    url.searchParams.delete("genre");
  }
  if (query && page > 1) {
    url.searchParams.set("page", String(page));
  } else {
    url.searchParams.delete("page");
  }
  if (url.href !== previous) {
    window.history.pushState(window.history.state, "", url);
  }
  update(next);
}

function restoreSearch() {
  clearTimeout(timer);
  update(readSearchState());
}

window.addEventListener("popstate", restoreSearch);
import.meta.hot?.dispose(() => {
  window.removeEventListener("popstate", restoreSearch);
  clearTimeout(timer);
});

export function useShowSearchState<T>(select: (state: SearchState) => T): T {
  return useSyncExternalStore(subscribe, () => select(state));
}

export function setSearchQuery(query: string) {
  clearTimeout(timer);
  const term = query.trim();
  const params = { ...state.params, query: term, genre: null, page: 1 };
  if (!term || term === state.params.query) {
    commitSearch({ query, params });
    return;
  }

  update({ ...state, query });
  timer = setTimeout(() => commitSearch({ query, params }), 300);
}

export function setSearchGenre(genre: string | null) {
  if (state.query.trim() === state.params.query) {
    commitSearch({ ...state, params: { ...state.params, genre, page: 1 } });
  }
}

export function setSearchPage(page: number) {
  if (state.query.trim() === state.params.query) {
    commitSearch({ ...state, params: { ...state.params, page } });
  }
}
