import { useEffect, useEffectEvent } from "react";

// TODO: переписать на keyboardManager из курса
export function useEscape(onEscape: () => void) {
  const handleEscape = useEffectEvent(onEscape);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleEscape();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
