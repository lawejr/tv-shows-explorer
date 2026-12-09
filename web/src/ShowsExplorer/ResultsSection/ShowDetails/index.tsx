import { Poster } from "../../components/Poster";
import { usePresenter } from "./logic/usePresenter";
import type { Props } from "./logic/usePresenter";
import styles from "./styles.module.css";

export function ShowDetails(props: Props) {
  const { preview, setSummaryElement, summaryStyle } = usePresenter(props);

  return (
    <aside className={styles["tv-corner"]} aria-label="Описание выбранного сериала">
      <div className={styles.crt}>
        <div key={preview?.show.id ?? "idle"} className={styles["crt-glass"]}>
          <span className={styles["crt-osd"]}>Av 1 · Play ▷</span>
          <div className={styles["tape-preview"]} aria-live="polite">
            {preview ? (
              <div className={styles["tv-show"]}>
                <Poster
                  key={preview.show.poster}
                  src={preview.show.poster}
                  alt={preview.posterAlt}
                  className={styles.poster}
                />
                <div>
                  <small>{preview.metadata}</small>
                  <h2>{preview.show.title}</h2>
                  <div ref={setSummaryElement} className={styles.summary}>
                    <p style={summaryStyle}>{preview.summary}</p>
                  </div>
                  <small>{preview.genres}</small>
                </div>
              </div>
            ) : (
              <>
                <b>
                  Be kind.
                  <br />
                  Rewind.
                </b>
                <p>
                  Найдите сериал.
                  <br />
                  Достаньте кассету с полки.
                </p>
              </>
            )}
          </div>
          <div className={styles.scanlines} aria-hidden="true" />
        </div>
        <div className={styles["tv-bottom"]} aria-hidden="true">
          <span>Trinitron / color Tv</span>
          <i />
          <i />
          <b>●</b>
        </div>
      </div>
      <div className={styles.vcr} aria-hidden="true">
        <span>Vhs hi-fi stereo</span>
        <div className={styles["cassette-bay"]} />
        <b>00:00</b>
      </div>
      <div className={styles["rental-sticker"]}>
        Не забудьте
        <br />
        <strong>Ещё одну серию.</strong>
      </div>
    </aside>
  );
}
