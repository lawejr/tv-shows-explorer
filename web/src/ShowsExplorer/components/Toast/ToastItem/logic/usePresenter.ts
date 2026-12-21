import { useEffect, useRef } from "react";
import type { AnimationEvent } from "react";
import type { ToastNotification } from "@/models/toast";
import styles from "../styles.module.css";
import { useToastPosition } from "./hooks/useToastPosition";

export interface Props {
  notification: ToastNotification;
  layoutVersion: string;
  onDismiss: (id: number) => void;
  onExitComplete: () => void;
}

export function usePresenter(props: Props) {
  const { notification, onDismiss } = props;
  const { id, durationMs, isExiting, action } = notification;
  const setElement = useToastPosition(props.layoutVersion, isExiting);
  const actionUsedRef = useRef(false);

  useEffect(() => {
    if (isExiting) {
      return;
    }
    const timer = window.setTimeout(() => onDismiss(id), durationMs);
    return () => window.clearTimeout(timer);
  }, [id, durationMs, isExiting, onDismiss]);

  function onAction() {
    if (!action || actionUsedRef.current || isExiting) {
      return;
    }
    actionUsedRef.current = true;
    action.onClick();
    onDismiss(id);
  }

  return {
    containerProps: {
      onAnimationEnd: (event: AnimationEvent<HTMLDivElement>) => {
        if (
          isExiting &&
          event.target === event.currentTarget &&
          !event.nativeEvent.pseudoElement &&
          event.animationName === getComputedStyle(event.currentTarget).animationName
        ) {
          props.onExitComplete();
        }
      },
      className: `${styles.toast} ${isExiting ? styles.leaving : ""}`,
    },
    setElement,
    action: action && { label: action.label, onClick: onAction },
  };
}
