import { useCallback, useState } from "react";
import styles from "../styles.module.css";
import { missingPoster } from "./missingPoster";

export interface Props {
  src: string | null;
  alt: string;
  className?: string;
}

export function usePresenter(props: Props) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const onLoad = () => setStatus("loaded");
  const onError = () => setStatus("error");
  const setImageElement = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) {
      setStatus(image.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return {
    imageProps: {
      src: props.src ?? missingPoster,
      onLoad,
      onError,
    },
    setImageElement,
    display: {
      className: `${styles.poster} ${props.className ?? ""}`,
      errorLabel: props.alt || "Обложка недоступна",
      isLoading: status === "loading",
      isError: status === "error",
      imageClassName: status === "loaded" ? styles.image : styles.hidden,
    },
  };
}
