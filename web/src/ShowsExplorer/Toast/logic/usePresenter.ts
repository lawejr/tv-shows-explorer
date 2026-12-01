import type { ToastNotification } from "@/ShowsExplorer/logic/hooks/useToast";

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
      onAction: () => {
        notification.action?.onClick();
        props.onDismiss(notification.id);
      },
      onExitComplete: () => props.onRemove(notification.id),
    })),
  };
}
