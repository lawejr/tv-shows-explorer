import { useMemo, useState } from "react";
import { useShowSearch } from "./hooks/useShowSearch";
import { useFavorites } from "./hooks/useFavorites";
import { useToast } from "./hooks/useToast";

const showsPerPage = 3;

const allGenres = "All";

export function usePresenter() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState(allGenres);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const toast = useToast();
  const favorites = useFavorites(toast.showToast, () => toast.showToast("Не удалось изменить избранное"));
  const { matches, genres, meta, visibleGenre, isError, isLoading, resultKey, onRetry } = useShowSearch({
    query,
    genre: genre === allGenres ? null : genre,
    page,
    pageSize: showsPerPage,
  });
  const selectedShow = useMemo(() => matches.find((show) => show.id === selectedId) ?? null, [matches, selectedId]);
  const onSearch = (value: string) => {
    setQuery(value);
    setGenre(allGenres);
    setPage(1);
    setSelectedId(null);
  };
  const onGenreChange = (value: string) => {
    setGenre(value);
    setPage(1);
    setSelectedId(null);
  };
  const onPageChange = (value: number) => {
    setPage(value);
    setSelectedId(null);
  };
  let status = "Полка ждёт вашего запроса";
  if (isLoading) {
    status = "Ищем кассеты…";
  } else if (isError) {
    status = "Не удалось получить сериалы. Проверьте подключение и попробуйте ещё раз.";
  } else if (query.trim()) {
    status = `«${query.trim()}» — ничего не найдено`;
  }

  return {
    query,
    genre: visibleGenre ?? allGenres,
    genres,
    page: meta?.page ?? 1,
    current: matches,
    selectedShow,
    count: meta?.total ?? 0,
    pages: meta?.totalPages ?? 0,
    nextPage: meta?.nextPage ?? null,
    hasResults: matches.length > 0,
    isSearching: isLoading && matches.length > 0,
    isError,
    resultKey,
    onRetry,
    status,
    onSearch,
    onGenreChange,
    onPageChange,
    onSelect: setSelectedId,
    favorites,
    favoritesOpen,
    toastNotifications: toast.notifications,
    onDismissToast: toast.dismiss,
    onRemoveToast: toast.remove,
    onToggleFavorites: () => setFavoritesOpen((value) => !value),
  };
}
