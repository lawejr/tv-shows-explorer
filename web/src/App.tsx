import { usePresenter } from "./logic/usePresenter";
import { ShowsExplorer } from "./ShowsExplorer";

export default function App() {
  const { verificationFailed, onRetrySession } = usePresenter();

  return (
    <>
      {verificationFailed && (
        <div role="alert">
          Не удалось проверить сессию. <button onClick={onRetrySession}>Повторить</button>
        </div>
      )}
      <ShowsExplorer />
    </>
  );
}
