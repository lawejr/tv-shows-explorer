import { createBrowserStorage } from "./core/createBrowserStorage";

export const safeLocalStorage = createBrowserStorage("localStorage");
export const safeSessionStorage = createBrowserStorage("sessionStorage");
