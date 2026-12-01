"use client";

import Image from "next/image";
import { useSiteContent } from "./ContentProvider";
import { safeImage } from "@/lib/site-content";

export default function BrandLogo() {
  const { brand } = useSiteContent();

  return (
    <Image
      className="brand-logo"
      src={safeImage(brand.logoUrl) || "/brand/eduvision-logo.jpeg"}
      alt={`${brand.name} logo`}
      width={1190}
      height={356}
      unoptimized
      loading="eager"
    />
  );
}
