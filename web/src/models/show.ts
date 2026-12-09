export interface Show {
  id: number;
  title: string;
  premiered: string | null;
  genres: string[];
  rating: number | null;
  summary: string | null;
  poster: string | null;
}

export function isShow(value: unknown): value is Show {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const show = value as Record<string, unknown>;

  return (
    typeof show.id === "number" &&
    typeof show.title === "string" &&
    (typeof show.premiered === "string" || show.premiered === null) &&
    Array.isArray(show.genres) &&
    show.genres.every((genre) => typeof genre === "string") &&
    (typeof show.rating === "number" || show.rating === null) &&
    (typeof show.summary === "string" || show.summary === null) &&
    (typeof show.poster === "string" || show.poster === null)
  );
}
