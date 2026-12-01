"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export default function SiteImage({ src, fallbackSrc, alt, ...props }: Omit<ImageProps, "src" | "onError"> & { src: string; fallbackSrc?: string }) {
  const [failedSource, setFailedSource] = useState("");
  if (failedSource === src && !fallbackSrc) return null;
  return <Image {...props} alt={alt} src={failedSource === src ? fallbackSrc! : src} unoptimized onError={() => setFailedSource(src)} />;
}
