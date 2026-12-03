"use client";
import { cx } from "@/lib/class-names";
import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/Button";
const subscribe = () => () => {};
function getReceipt() {
  try {
    const receipt = JSON.parse(
      sessionStorage.getItem("eduvision.enquiry-confirmation") ?? "null",
    );
    if (
      !receipt ||
      typeof receipt.reference !== "string" ||
      !/^[\w-]{10,80}$/.test(receipt.reference) ||
      !Number.isFinite(receipt.createdAt)
    )
      return "";
    const age = Date.now() - receipt.createdAt;
    return age >= 0 && age < 86400000 ? receipt.reference : "";
  } catch {
    return "";
  }
}
export default function ThankYou() {
  const reference = useSyncExternalStore(subscribe, getReceipt, () => "");
  return (
    <section
      className={cx(
        "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        "u-features-enquiries-receipt-section [&.u-features-enquiries-receipt-section]:py-16",
        "[&.u-features-enquiries-receipt-section]:[scroll-margin-top:110px]",
        "[&.u-features-enquiries-receipt-section_>_h2]:[max-width:900px]",
        "[&.u-features-enquiries-receipt-section_>_h2]:[font-size:clamp(1.75rem,_2.8vw,_2.5rem)]",
        "[&.u-features-enquiries-receipt-section_>_h2]:[line-height:1.2]",
        "[&.u-features-enquiries-receipt-section_>_h2]:mb-4 max-[600px]:[&.u-features-enquiries-receipt-section]:py-11",
        "u-features-enquiries-receipt [&.u-features-enquiries-receipt]:[max-width:800px]",
      )}
    >
      <h2>
        {reference
          ? "Your enquiry has been received."
          : "Send an enquiry to get started."}
      </h2>
      <p>
        {reference
          ? "Thank you for contacting Eduvision Enterprises. Our team will follow up about your requirements."
          : "A confirmation will appear here after your enquiry is successfully submitted."}
      </p>
      {reference && (
        <p>
          Enquiry reference: <strong>{reference}</strong>
        </p>
      )}
      <ButtonLink href={reference ? "/" : "/enquiry-form"}>
        {reference ? "Back to Home" : "Enquire Now"}
      </ButtonLink>
    </section>
  );
}
