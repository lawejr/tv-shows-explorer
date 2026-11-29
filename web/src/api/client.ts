const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "") + "/api";

type RequestOptions = {
  signal?: AbortSignal;
} & (
  | { method?: "GET" | "HEAD"; body?: never }
  | { method: "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS"; body?: unknown }
);

export async function request(
  path: `/${string}`,
  { method = "GET", body, signal }: RequestOptions = {},
): Promise<Response> {
  const response = await fetch(apiBaseUrl + path, {
    method,
    signal,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Backend: ${response.status}`);
  }
  return response;
}

export async function requestJson<T>(
  path: `/${string}`,
  parse: (value: unknown) => T,
  options?: RequestOptions & { method?: Exclude<RequestOptions["method"], "HEAD"> },
): Promise<T> {
  const response = await request(path, options);
  return parse(await response.json());
}
