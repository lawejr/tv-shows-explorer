import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";

export function ToastItem(props: Props) {
  const { setElement, containerProps } = usePresenter(props);

  return (
    <div ref={setElement} {...containerProps} role="status">
      <span>{props.notification.message}</span>
      {props.notification.action && (
        <button type="button" onClick={props.onAction}>
          {props.notification.action.label}
        </button>
      )}
    </div>
  );
}
