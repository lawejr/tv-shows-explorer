import { useCallback, useRef, useState } from "react";
import type { ToastAction, ToastNotification } from "@/models/toast";

export function useToast(sessionId: number | null) {
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);
  const [ownerId, setOwnerId] = useState(sessionId);
  if (ownerId !== sessionId) {
    setOwnerId(sessionId);
    setNotifications([]);
  }

  const nextIdRef = useRef(0);
  const dismiss = useCallback((id: number) => {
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
    setNotifications((current) => current.filter((notification) => notification.id !== id));
  }, []);
  const showToast = useCallback((message: string, action?: ToastAction) => {
    nextIdRef.current += 1;
    const notification = {
      id: nextIdRef.current,
      message,
      durationMs: action === undefined ? 3_000 : 5_000,
      isExiting: false,
      action,
    };

    setNotifications((current) => [...current, notification]);
  }, []);

  return {
    notifications,
    dismiss,
    remove,
    showToast,
  };
}
