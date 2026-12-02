"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { resolveImageAsset } from "@/lib/image-assets";

export default function SiteImage({ src, fallbackSrc, alt, ...props }: Omit<ImageProps, "src" | "onError"> & { src: string; fallbackSrc?: string }) {
  const [failedSource, setFailedSource] = useState("");
  if (failedSource === src && !fallbackSrc) return null;
  const source = resolveImageAsset(failedSource === src ? fallbackSrc! : src);
  // Remote CMS images stay direct; local assets receive responsive Next.js optimisation.
  const remote = !source.startsWith("/") || source.startsWith("//");
  return <Image {...props} alt={alt} src={source} unoptimized={remote} onError={() => setFailedSource(src)} />;
}
