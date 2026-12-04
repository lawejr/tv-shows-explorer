export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastNotification {
  id: number;
  message: string;
  durationMs: number;
  isExiting: boolean;
  action?: ToastAction;
}
