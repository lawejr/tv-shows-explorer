import { useRef } from "react";
import type { ToastNotification } from "@/ShowsExplorer/logic/hooks/useToast";

export interface Props {
  notifications: ToastNotification[];
  onDismiss: (id: number) => void;
  onRemove: (id: number) => void;
}

export function usePresenter(props: Props) {
  const usedActionsRef = useRef(new Set<number>());
  const layoutVersion = props.notifications.map((notification) => notification.id).join(",");

  return {
    items: props.notifications.map((notification) => ({
      notification,
      layoutVersion,
      onAction: () => {
        if (notification.isExiting || usedActionsRef.current.has(notification.id)) {
          return;
        }
        usedActionsRef.current.add(notification.id);
        notification.action?.onClick();
        props.onDismiss(notification.id);
      },
      onExitComplete: () => props.onRemove(notification.id),
    })),
  };
}
