"use client";

import { cx } from "@/lib/class-names";
import { useId, useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { useAdmin } from "../AdminProvider";
import AdminField from "./AdminField";
import styles from "../admin.styles";
async function optimise(file: File) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 5 * 1024 * 1024
  )
    throw new Error("Choose a JPEG, PNG or WebP image under 5 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    if (bitmap.width * bitmap.height > 40000000)
      throw new Error("Choose an image smaller than 40 megapixels.");
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas
      .getContext("2d")!
      .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (blob) =>
          blob
            ? resolve(blob)
            : reject(new Error("Unable to process this image.")),
        "image/webp",
        0.85,
      ),
    );
  } finally {
    bitmap.close();
  }
}
export default function ImageField({
  value,
  onChange,
  onBusy,
}: {
  value: string;
  onChange: (value: string) => void;
  onBusy?: (busy: boolean) => void;
}) {
  const { demo } = useAdmin(),
    id = useId(),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <div className={cx(styles.field)}>
      <AdminField
        label="Image URL"
        value={value}
        onChange={onChange}
        maxLength={2000}
        help="Use an HTTPS URL or an existing /images/ path."
      />
      <label htmlFor={id}>Upload image</label>
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={demo || busy}
        onChange={async (e) => {
          const input = e.currentTarget,
            file = input.files?.[0];
          if (!file) return;
          setBusy(true);
          onBusy?.(true);
          setError("");
          try {
            if (!storage) throw new Error("Connect Firebase Storage first.");
            const blob = await optimise(file),
              target = ref(
                storage,
                "site-media/" + crypto.randomUUID() + ".webp",
              );
            await uploadBytes(target, blob, {
              contentType: "image/webp",
              cacheControl: "public,max-age=31536000,immutable",
            });
            onChange(await getDownloadURL(target));
          } catch (error) {
            setError(
              error instanceof Error
                ? error.message
                : "Upload failed. Please try again.",
            );
          } finally {
            setBusy(false);
            onBusy?.(false);
            input.value = "";
          }
        }}
      />
      <p className={cx(styles.help)}>
        {busy
          ? "Optimising and uploading…"
          : demo
            ? "Uploads become available after Firebase is connected. You can use an existing image URL in preview."
            : "JPEG, PNG or WebP, up to 5 MB. Uploads are optimised to WebP."}
      </p>
      {error && (
        <p role="alert" className={cx(styles.error)}>
          {error}
        </p>
      )}
    </div>
  );
}
