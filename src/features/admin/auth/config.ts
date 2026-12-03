import { firebaseConfigured } from "@/lib/firebase";

export const adminPreviewEnabled =
  process.env.NODE_ENV === "development" && !firebaseConfigured;
