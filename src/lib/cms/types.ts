export type ManagedRecord<T> = {
  content: T;
  revision: number;
  updatedBy: string;
  updatedAt: unknown;
  schemaVersion: 1;
};
export type Versions = { draft: number; published: number };
export type ManagedPair<T> = {
  draft: ManagedRecord<T> | null;
  published: ManagedRecord<T> | null;
};
export type ManagedArea = "blog" | "settings" | "jobs";
export const versionsOf = <T>(pair: ManagedPair<T>): Versions => ({
  draft: pair.draft?.revision ?? 0,
  published: pair.published?.revision ?? 0,
});
export const CONFLICT_MESSAGE =
  "Another administrator changed this record. Reload it before saving; your current entries have not been overwritten.";
