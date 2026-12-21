export function readSearchParams(search: URLSearchParams) {
  const query = (search.get("q") ?? "").trim().slice(0, 100);
  const rawPage = search.get("page") ?? "";
  const page = /^[1-9]\d*$/.test(rawPage) ? Number(rawPage) : 1;

  return {
    query,
    genre: query ? search.get("genre")?.trim() || null : null,
    page: query && Number.isSafeInteger(page) ? page : 1,
    pageSize: 3,
  };
}

export function writeSearchParams(search: URLSearchParams, next: ReturnType<typeof readSearchParams>) {
  const updated = new URLSearchParams(search);
  for (const [key, value] of [
    ["q", next.query],
    ["genre", next.query ? next.genre : null],
    ["page", next.query && next.page > 1 ? String(next.page) : null],
  ] as const) {
    if (value) {
      updated.set(key, value);
    } else {
      updated.delete(key);
    }
  }
  return updated;
}
