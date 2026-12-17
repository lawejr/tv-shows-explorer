import { useCallback, useState } from "react";
import type { ChangeEvent, SubmitEvent, SyntheticEvent } from "react";
import { useLogin } from "./hooks/useLogin";

export type Props = { onClose: () => void };

export function usePresenter(props: Props) {
  const [email, setEmail] = useState("");
  const login = useLogin();
  const setDialogElement = useCallback((dialog: HTMLDialogElement | null) => {
    if (dialog) {
      dialog.showModal();
      return () => dialog.close();
    }
  }, []);

  return {
    email,
    setDialogElement,
    isSubmitting: login.isPending,
    submitLabel: login.isPending ? "Входим…" : "Войти",
    loginError: login.isError,
    onEmailChange: (event: ChangeEvent<HTMLInputElement>) => {
      setEmail(event.target.value);
      if (login.isError) {
        login.reset();
      }
    },
    onCancel: (event: SyntheticEvent<HTMLDialogElement>) => {
      event.preventDefault();
      if (!login.isPending) {
        props.onClose();
      }
    },
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!login.isPending) {
        login.mutate(email.trim(), { onSuccess: props.onClose });
      }
    },
  };
}
