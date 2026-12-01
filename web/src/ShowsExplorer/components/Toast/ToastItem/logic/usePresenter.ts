import { useCallback, useLayoutEffect, useRef } from "react";
import type { AnimationEvent } from "react";
import styles from "@/ShowsExplorer/components/Toast/ToastItem/styles.module.css";
import type { ToastNotification } from "@/ShowsExplorer/logic/hooks/useToast";

export interface Props {
  notification: ToastNotification;
  layoutVersion: string;
  onAction: () => void;
  onExitComplete: () => void;
}

export function usePresenter(props: Props) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<number | null>(null);
  const setElement = useCallback((element: HTMLDivElement | null) => {
    elementRef.current = element;
  }, []);

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (element === null || props.notification.isExiting) {
      return;
    }

    const top = element.getBoundingClientRect().top;
    const motionIsReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (topRef.current !== null && topRef.current !== top && !motionIsReduced) {
      element.animate(
        [
          {
            transform: `translateY(${topRef.current - top}px)`,
          },
          {
            transform: "translateY(0)",
          },
        ],
        {
          duration: 240,
          easing: "ease-out",
        },
      );
    }
    topRef.current = top;
  }, [props.layoutVersion, props.notification.isExiting]);

  return {
    containerProps: {
      onAnimationEnd: (event: AnimationEvent<HTMLDivElement>) => {
        if (
          props.notification.isExiting &&
          event.target === event.currentTarget &&
          !event.nativeEvent.pseudoElement &&
          event.animationName === getComputedStyle(event.currentTarget).animationName
        ) {
          props.onExitComplete();
        }
      },
      className: `${styles.toast} ${props.notification.isExiting ? styles.leaving : ""}`,
    },
    setElement,
  };
}
