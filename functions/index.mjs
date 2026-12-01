import { initializeApp } from "firebase-admin/app";
import { FieldValue } from "firebase-admin/firestore";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { defineSecret, defineString } from "firebase-functions/params";
import { processNotification } from "./notification.mjs";

initializeApp();
const apiKey = defineSecret("RESEND_API_KEY");
const inbox = defineString("ENQUIRY_INBOX", { description: "Business inbox for website enquiry alerts", default: "" });
const sender = defineString("ENQUIRY_SENDER", { description: "Sender address on a domain verified with Resend", default: "" });

export const notifyNewEnquiry = onDocumentCreated({ document: "leads/{leadId}", secrets: [apiKey], retry: true, maxInstances: 2, timeoutSeconds: 60 }, async (event) => {
  if (!event.data) return;
  const ref = event.data.ref;
  const current = await ref.get();
  if (!current.exists) return;
  const writeStatus = async (values) => {
    try { await ref.update({ ...values, notificationUpdatedAt: FieldValue.serverTimestamp() }); }
    catch (error) { if (error.code !== 5) throw error; }
  };
  await processNotification({
    id: event.params.leadId, lead: event.data.data(), createdAt: Date.parse(event.time), previousStatus: current.data().notificationStatus,
    config: process.env.FUNCTIONS_EMULATOR === "true" ? { demo: true } : { apiKey: apiKey.value(), inbox: inbox.value(), sender: sender.value() },
    writeStatus,
  });
});
