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
      className={cx(
        "ui-whatsapp-float fixed [right:max(20px,_env(safe-area-inset-right))]",
        "[bottom:max(20px,_env(safe-area-inset-bottom))] [z-index:25] [width:48px] [height:48px] grid",
        "[place-items:center] [background:#1daa58] [color:white] [border:2px_solid_white] [border-radius:50%]",
        "[box-shadow:0_4px_16px_#12315830] [&_svg]:[width:29px] [&_svg]:[height:29px] [&:hover]:[background:#168a47]",
        "max-[600px]:[right:max(16px,_env(safe-area-inset-right))]",
        "max-[600px]:[bottom:max(16px,_env(safe-area-inset-bottom))] max-[600px]:[width:44px] max-[600px]:[height:44px]",
      )}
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
