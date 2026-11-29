import { useCallback, useEffect, useRef, useState } from "react";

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

export function useToast() {
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef(new Map<number, ReturnType<typeof window.setTimeout>>());
  const dismiss = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
    }

    timersRef.current.delete(id);
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              isExiting: true,
            }
          : notification,
      ),
    );
  }, []);
  const remove = useCallback((id: number) => {
    timersRef.current.delete(id);
    setNotifications((current) => current.filter((notification) => notification.id !== id));
  }, []);
  const showToast = useCallback(
    (message: string, action?: ToastAction) => {
      nextIdRef.current += 1;
      const notification = {
        id: nextIdRef.current,
        message,
        durationMs: action === undefined ? 3_000 : 5_000,
        isExiting: false,
        action,
      };

      setNotifications((current) => [...current, notification]);
      timersRef.current.set(
        notification.id,
        window.setTimeout(() => dismiss(notification.id), notification.durationMs),
      );
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return {
    notifications,
    dismiss,
    remove,
    showToast,
  };
}
