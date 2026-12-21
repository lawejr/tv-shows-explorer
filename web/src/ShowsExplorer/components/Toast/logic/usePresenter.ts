import type { ToastNotification } from "@/models/toast";

export interface Props {
  notifications: ToastNotification[];
  onDismiss: (id: number) => void;
  onRemove: (id: number) => void;
}

export function usePresenter(props: Props) {
  const layoutVersion = props.notifications.map((notification) => notification.id).join(",");

  return {
    items: props.notifications.map((notification) => ({
      notification,
      layoutVersion,
      onDismiss: props.onDismiss,
      onExitComplete: () => props.onRemove(notification.id),
    })),
  };
}
