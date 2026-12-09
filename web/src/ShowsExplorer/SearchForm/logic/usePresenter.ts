import { useCallback, useRef } from "react";
import type { ChangeEvent, KeyboardEvent, SubmitEvent } from "react";
import { setSearchQuery, useShowSearchState } from "@/stores/showSearch";

export function usePresenter() {
  const query = useShowSearchState((state) => state.query);
  const inputRef = useRef<HTMLInputElement>(null);
  const setInputElement = useCallback((element: HTMLInputElement | null) => {
    inputRef.current = element;
  }, []);
  const onChange = (event: ChangeEvent<HTMLInputElement>) => setSearchQuery(event.target.value);
  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };
  const suggestions = ["Breaking Bad", "Game of Thrones", "Friends", "Sherlock", "The Office"].map((title) => ({
    title,
    onClick: () => {
      setSearchQuery(title);
      inputRef.current?.focus();
    },
  }));
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Escape") {
      return;
    }
    setSearchQuery("");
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
