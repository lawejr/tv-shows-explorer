import { getSessionToken } from "@/stores/session";

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "") + "/api";

export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`Backend: ${status}`);
    this.name = "HttpError";
  }
}

type RequestOptions = {
  signal?: AbortSignal;
} & (
  | { method?: "GET" | "HEAD"; body?: never }
  | { method: "POST" | "PUT" | "PATCH" | "DELETE" | "OPTIONS"; body?: unknown }
);

async function request(
  path: `/${string}`,
  { method = "GET", body, signal }: RequestOptions,
  token?: string,
): Promise<Response> {
  const headers = new Headers();
  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }
  if (token !== undefined) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(apiBaseUrl + path, {
    method,
    signal,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new HttpError(response.status);
  }
  return response;
}

type ApiRequestOptions = RequestOptions & { auth?: "required" };

export function requestApi(path: `/${string}`, { auth, ...options }: ApiRequestOptions = {}): Promise<Response> {
  if (auth === "required") {
    const token = getSessionToken();
    if (token === null) {
      return Promise.reject(new HttpError(401));
    }

    return request(path, options, token);
  }

  return request(path, options);
}

export async function requestJson<T>(
  path: `/${string}`,
  parse: (value: unknown) => T,
  options?: ApiRequestOptions & { method?: Exclude<RequestOptions["method"], "HEAD"> },
): Promise<T> {
  const response = await requestApi(path, options);
  return parse(await response.json());
}
