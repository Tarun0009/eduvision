export type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  booleanValue?: boolean;
  timestampValue?: string;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
  nullValue?: null;
};

export type FirestoreDocument = {
  name: string;
  fields?: Record<string, FirestoreValue>;
  updateTime?: string;
};

const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/** Decode a single Firestore REST API typed value into plain JS data. */
export function decodeFirestoreValue(value: FirestoreValue): unknown {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if (value.mapValue) return decodeFirestoreFields(value.mapValue.fields ?? {});
  if (value.arrayValue)
    return (value.arrayValue.values ?? []).map(decodeFirestoreValue);
  return null;
}

/** Decode a Firestore REST document field map while blocking prototype pollution keys. */
export function decodeFirestoreFields(
  fields: Record<string, FirestoreValue>,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(fields)
      .filter(([key]) => !BLOCKED_KEYS.has(key))
      .map(([key, value]) => [key, decodeFirestoreValue(value)]),
  );
}

/** Build the Firestore REST endpoint for a top-level collection, or null if unconfigured. */
export function firestoreCollectionEndpoint(
  collection: string,
  invalidProjectMessage = "Invalid Firebase project configuration.",
): string | null {
  const project = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!project) return null;
  if (!/^[a-z0-9-]+$/.test(project)) throw new Error(invalidProjectMessage);
  return `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/${collection}`;
}
