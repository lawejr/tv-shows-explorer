import { useCallback, useLayoutEffect, useRef } from "react";

export function useToastPosition(layoutVersion: string, isExiting: boolean) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<number | null>(null);
  const setElement = useCallback((element: HTMLDivElement | null) => {
    elementRef.current = element;
  }, []);

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (element === null || isExiting) {
      return;
    }

    const top = element.getBoundingClientRect().top;
    const previousTop = topRef.current;
    topRef.current = top;
    if (previousTop === null || previousTop === top || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const animation = element.animate(
      [{ transform: `translateY(${previousTop - top}px)` }, { transform: "translateY(0)" }],
      { duration: 240, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [layoutVersion, isExiting]);

  return setElement;
}
