import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { Show } from "@/models/show";

export interface Props {
  show: Show | null;
}

export function usePresenter(props: Props) {
  const { show } = props;
  const summaryRef = useRef<HTMLDivElement>(null);
  const setSummaryElement = useCallback((element: HTMLDivElement | null) => {
    summaryRef.current = element;
  }, []);
  const [summaryLines, setSummaryLines] = useState(1);

  useLayoutEffect(() => {
    const container = summaryRef.current;
    const paragraph = container?.querySelector("p");
    if (!container || !paragraph) {
      return undefined;
    }
    const measure = () => {
      const lineHeight = Number.parseFloat(getComputedStyle(paragraph).lineHeight);
      setSummaryLines(Math.max(1, Math.floor(container.clientHeight / lineHeight)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    measure();

    return () => observer.disconnect();
  }, [show?.id]);

  return {
    setSummaryElement,
    summaryStyle: {
      WebkitLineClamp: summaryLines,
    },
    preview: show && {
      title: show.title,
      poster: show.poster,
      summary: show.summary ?? "Описание пока отсутствует.",
      metadata: `${show.premiered?.slice(0, 4) ?? "—"} · ★ ${show.rating ?? "—"}`,
      genres: show.genres.join(" / "),
      posterAlt: `Обложка ${show.title}`,
      id: show.id,
    },
  };
}
