import { useCallback, useRef } from "react";
import type { ChangeEvent, KeyboardEvent, SubmitEvent } from "react";

export interface Props {
  query: string;
  onSearch: (value: string) => void;
}

export function usePresenter(props: Props) {
  const { query, onSearch } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const setInputElement = useCallback((element: HTMLInputElement | null) => {
    inputRef.current = element;
  }, []);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => onSearch(event.target.value);
  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };
  const suggestions = ["Breaking Bad", "Game of Thrones", "Friends", "Sherlock", "The Office"].map((title) => ({
    title,
    onClick: () => {
      onSearch(title);
      inputRef.current?.focus();
    },
  }));
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Escape") {
      return;
    }
    onSearch("");
    inputRef.current?.focus();
  };

  return {
    query,
    setInputElement,
    onChange,
    onSubmit,
    suggestions,
    onKeyDown,
  };
}
