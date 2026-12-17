import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function LoginModal(props: Props) {
  // Separate the dialog ref callback so the refs rule can verify the render fields.
  const { setDialogElement, onCancel, onSubmit, email, onEmailChange, isSubmitting, loginError, submitLabel } =
    usePresenter(props);

  return (
    <dialog className={styles.dialog} ref={setDialogElement} onCancel={onCancel} aria-labelledby="login-title">
      <form className={styles.form} onSubmit={onSubmit}>
        <h2 className={styles.heading} id="login-title">
          Вход
        </h2>
        <label htmlFor="login-email">Email</label>
        <input
          className={styles.input}
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={onEmailChange}
          disabled={isSubmitting}
        />
        {loginError && <p role="alert">Не удалось войти. Проверьте адрес и попробуйте ещё раз.</p>}
        <button className={styles.submit} type="submit" disabled={isSubmitting}>
          {submitLabel}
        </button>
        <button className={styles.cancel} type="button" onClick={props.onClose} disabled={isSubmitting}>
          Отмена
        </button>
      </form>
    </dialog>
  );
}
