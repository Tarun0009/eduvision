"use client";
import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { safeImage } from "@/lib/site-content";
export default function BrandLogo() {
  const { brand } = useSiteContent();
  return (
    <SiteImage
      className={cx(
        "ui-brand-logo block [width:210px] [max-width:100%] [height:auto] [border-radius:4px]",
      )}
      src={safeImage(brand.logoUrl) || "/brand/eduvision-logo.webp"}
      fallbackSrc="/brand/eduvision-logo.webp"
      alt={`${brand.name} logo`}
      width={1190}
      height={356}
      sizes="(max-width: 600px) 150px, 210px"
      loading="eager"
    />
  );
}
