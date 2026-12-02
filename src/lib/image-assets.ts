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

const imagePositions: Record<string, string> = {
  "/images/study-india.webp": "50% 74%",
  "/images/work-abroad.webp": "50% 40%",
  "/images/students-campus.webp": "50% 58%",
  "/images/study-abroad.webp": "50% 58%",
};

/** Keep people in frame when portrait assets are used in landscape layouts. */
export function imageFocalPoint(source: string): string {
  return imagePositions[resolveImageAsset(source)] ?? "50% 50%";
}
