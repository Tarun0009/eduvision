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

/** Static classes keep image crops available to Tailwind's source scanner. */
const imagePositionClasses: Record<string, string> = {
  "/images/study-india.webp": "object-[50%_74%]",
  "/images/work-abroad.webp": "object-[50%_40%]",
  "/images/students-campus.webp": "object-[50%_58%]",
  "/images/study-abroad.webp": "object-[50%_58%]",
};
export function imagePositionClass(source: string): string {
  return imagePositionClasses[resolveImageAsset(source)] ?? "object-center";
}
