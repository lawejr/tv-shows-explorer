import { useCallback, useRef } from "react";
import type { ChangeEvent, KeyboardEvent, SubmitEvent } from "react";
import { useSearchInput } from "./hooks/useSearchInput";

export function usePresenter() {
  const { query, setQuery } = useSearchInput();
  const inputRef = useRef<HTMLInputElement>(null);
  const setInputElement = useCallback((element: HTMLInputElement | null) => {
    inputRef.current = element;
  }, []);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value);
  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };
  const suggestions = ["Breaking Bad", "Game of Thrones", "Friends", "Sherlock", "The Office"].map((title) => ({
    title,
    onClick: () => {
      setQuery(title);
      inputRef.current?.focus();
    },
  }));
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Escape") {
      return;
    }
    setQuery("");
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
