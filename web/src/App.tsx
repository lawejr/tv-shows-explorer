import { Navigate, Route, Routes } from "react-router";
import { DeveloperPanel } from "./DeveloperPanel";
import { usePresenter } from "./logic/usePresenter";
import { ShowsExplorer } from "./ShowsExplorer";

export default function App() {
  const { showDeveloperPanel, verificationFailed, onRetrySession } = usePresenter();

  return (
    <>
      {verificationFailed && (
        <div role="alert">
          Не удалось проверить сессию. <button onClick={onRetrySession}>Повторить</button>
        </div>
      )}
      <Routes>
        <Route path="/" element={<ShowsExplorer />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showDeveloperPanel && <DeveloperPanel />}
    </>
  );
}
