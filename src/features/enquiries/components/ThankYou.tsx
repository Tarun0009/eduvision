"use client";

import { cx } from "@/lib/class-names";
import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/Button";
import styles from "./EnquirySection.styles";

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
      className={cx(`container ${styles.receiptSection} ${styles.receipt}`)}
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
