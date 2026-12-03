"use client";

import { cx } from "@/lib/class-names";
import { useSiteContent } from "@/components/providers/ContentProvider";
import { whatsappHref } from "@/lib/site-content";
import SocialIcon from "@/components/icons/SocialIcon";

export default function WhatsAppButton() {
  const { brand } = useSiteContent();
  const href = whatsappHref(brand.whatsappNumber);
  if (!href) return null;
  return (
    <a
      className={cx("whatsapp-float")}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      title="Chat on WhatsApp"
    >
      <SocialIcon name="WhatsApp" />
    </a>
  );
}
