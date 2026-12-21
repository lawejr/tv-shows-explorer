import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";

export function ToastItem(props: Props) {
  const { setElement, containerProps, action } = usePresenter(props);

  return (
    <div ref={setElement} {...containerProps} role="status">
      <span>{props.notification.message}</span>
      {action && (
        <button type="button" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
