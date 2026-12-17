import type { CSSProperties } from "react";
import { useShowSearch } from "../../hooks/useShowSearch";

export function usePresenter() {
  const search = useShowSearch();
  const {
    searchState: { params },
    commit,
  } = search;
  const setSearchGenre = (genre: string | null) => {
    if (search.query.trim() === params.query) {
      commit({ ...params, genre, page: 1 });
    }
  };
  const setSearchPage = (page: number) => {
    if (search.query.trim() === params.query) {
      commit({ ...params, page });
    }
  };
  const { meta, query } = search;
  const page = meta?.page ?? 1;
  const nextPage = meta?.nextPage ?? null;
  let status = "Полка ждёт вашего запроса";
  if (search.isLoading) {
    status = "Ищем кассеты…";
  } else if (search.isError) {
    status = "Не удалось получить сериалы. Проверьте подключение и попробуйте ещё раз.";
  } else if (query.trim()) {
    status = `«${query.trim()}» — ничего не найдено`;
  }

  return {
    hasResults: search.matches.length > 0,
    status,
    isError: search.isError,
    onRetry: search.onRetry,
    genres: [null, ...search.genres].map((value, index) => ({
      value,
      label: value ?? "Все жанры",
      selected: value === search.visibleGenre,
      style: {
        "--genre-delay": `${index * 45}ms`,
      } as CSSProperties,
      onClick: () => setSearchGenre(value),
    })),
    pages: Array.from(
      {
        length: meta?.totalPages ?? 0,
      },
      (_, i) => ({
        value: i + 1,
        label: `Страница ${i + 1}`,
        current: i + 1 === page,
        onClick: () => setSearchPage(i + 1),
      }),
    ),
    countLabel: `${meta?.total ?? 0} найдено`,
    first: page === 1,
    last: nextPage === null,
    previous: () => setSearchPage(page - 1),
    next: () => {
      if (nextPage !== null) {
        setSearchPage(nextPage);
      }
    },
  };
}
