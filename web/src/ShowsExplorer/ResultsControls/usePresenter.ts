import type { CSSProperties } from "react";

export interface Props {
  genres: string[];
  genre: string;
  page: number;
  pages: number;
  nextPage: number | null;
  count: number;
  resultKey: string;
  onGenreChange: (genre: string) => void;
  onPageChange: (page: number) => void;
}

export function usePresenter(props: Props) {
  return {
    resultKey: props.resultKey,
    genres: ["All", ...props.genres].map((value, index) => ({
      value,
      label: value === "All" ? "Все жанры" : value,
      selected: value === props.genre,
      style: {
        "--genre-delay": `${index * 45}ms`,
      } as CSSProperties,
      onClick: () => props.onGenreChange(value),
    })),
    pages: Array.from(
      {
        length: props.pages,
      },
      (_, i) => ({
        value: i + 1,
        label: `Страница ${i + 1}`,
        current: i + 1 === props.page,
        onClick: () => props.onPageChange(i + 1),
      }),
    ),
    countLabel: `${props.count} найдено`,
    first: props.page === 1,
    last: props.nextPage === null,
    previous: () => props.onPageChange(props.page - 1),
    next: () => {
      if (props.nextPage !== null) {
        props.onPageChange(props.nextPage);
      }
    },
  };
}
