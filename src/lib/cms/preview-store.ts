import type { ManagedArea, ManagedPair } from "./types";
const KEY = "eduvision.admin-preview.v1";
export const PREVIEW_EVENT = "eduvision-admin-preview";
type Store = Record<string, ManagedPair<unknown>>;
export function readPreviewStore(): Store {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}
export function readPreview<T>(area: ManagedArea, id: string): ManagedPair<T> {
  return (
    (readPreviewStore()[area + ":" + id] as ManagedPair<T>) ?? {
      draft: null,
      published: null,
    }
  );
}
export function writePreview<T>(
  area: ManagedArea,
  id: string,
  pair: ManagedPair<T>,
) {
  const store = readPreviewStore();
  store[area + ":" + id] = pair;
  sessionStorage.setItem(KEY, JSON.stringify(store));
  window.dispatchEvent(new Event(PREVIEW_EVENT));
}
