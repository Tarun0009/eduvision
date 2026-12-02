const localWebpImages: Record<string, string> = {
  "/images/students-campus.jpg": "/images/students-campus.webp",
  "/images/study-abroad.jpg": "/images/study-abroad.webp",
  "/images/study-india.jpg": "/images/study-india.webp",
  "/images/work-abroad.jpg": "/images/work-abroad.webp",
  "/images/digital-marketing.jpg": "/images/digital-marketing.webp",
  "/brand/eduvision-logo.jpeg": "/brand/eduvision-logo.webp",
};

/** Existing published content can keep its original image URLs. */
export function resolveImageAsset(source: string): string {
  return localWebpImages[source] ?? source;
}
