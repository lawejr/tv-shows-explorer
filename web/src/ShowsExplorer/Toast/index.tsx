import { ToastItem } from "./ToastItem";
import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function Toast(props: Props) {
  const { items } = usePresenter(props);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.stack} aria-live="polite">
      {items.map((item) => (
        <ToastItem key={item.notification.id} {...item} />
      ))}
    </div>
  );
}
