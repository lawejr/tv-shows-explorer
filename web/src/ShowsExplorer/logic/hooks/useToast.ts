import { useCallback, useEffect, useRef, useState } from "react";
import type { ToastAction, ToastNotification } from "@/models/toast";

export function useToast(sessionId: number | null) {
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);
  const [ownerId, setOwnerId] = useState(sessionId);
  if (ownerId !== sessionId) {
    setOwnerId(sessionId);
    setNotifications([]);
  }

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

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, [sessionId]);

  return {
    notifications,
    dismiss,
    remove,
    showToast,
  };
}
