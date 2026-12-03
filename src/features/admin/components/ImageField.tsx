"use client";
import { cx } from "@/lib/class-names";
import { useId, useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { useAdmin } from "../AdminProvider";
import AdminField from "./AdminField";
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
    <div
      className={cx(
        "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
        "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
        "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
        "[&.u-features-admin-admin-field_label]:font-semibold",
      )}
    >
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
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        {busy
          ? "Optimising and uploading…"
          : demo
            ? "Uploads become available after Firebase is connected. You can use an existing image URL in preview."
            : "JPEG, PNG or WebP, up to 5 MB. Uploads are optimised to WebP."}
      </p>
      {error && (
        <p
          role="alert"
          className={cx(
            "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
            "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
            "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
            "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
          )}
        >
          {error}
        </p>
      )}
    </div>
  );
}
