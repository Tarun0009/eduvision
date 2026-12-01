import { createHash } from "node:crypto";

const emailPattern = /^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/;
const reservedAddress = (email) => /@(?:[^@]*\.)?(?:example\.(?:com|net|org)|localhost|test)$/i.test(email) || /\.(?:test|invalid)$/i.test(email);

export function notificationPayload(id, lead, { inbox, sender }) {
  if (!emailPattern.test(inbox) || !emailPattern.test(sender) || reservedAddress(inbox) || reservedAddress(sender)) throw new Error("Configure real recipient and verified sender addresses before enabling notifications.");
  const fields = [["Reference", id], ["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ["Service", lead.goal], ["Country", lead.country], ["Interest", lead.interest], ["Source", lead.sourcePath || lead.section]];
  const message = typeof lead.message === "string" ? lead.message.trim().slice(0, 2000) : "";
  return { from: sender, to: [inbox], subject: "New EduVision website enquiry", text: "A new enquiry was saved on your website.\n\n" + fields.map(([label, value]) => `${label}: ${String(value ?? "").replace(/[\r\n]/g, " ").slice(0, 500) || "Not specified"}`).join("\n") + (message ? `\n\nMessage:\n${message}` : "") + "\n\nSign in to your website’s admin panel to assign an advisor and record the follow-up." };
}

export async function processNotification({ id, lead, createdAt, previousStatus, config, writeStatus, fetchImpl = fetch, now = Date.now() }) {
  if (previousStatus === "sent" || previousStatus === "demo") return;
  if (config.demo) { await writeStatus({ notificationStatus: "demo" }); return; }
  // Resend retains idempotency keys for 24 hours; stop automatic retries before that window expires.
  if (!Number.isFinite(createdAt) || now - createdAt >= 23 * 60 * 60 * 1000) { await writeStatus({ notificationStatus: "expired" }); return; }
  let payload;
  try {
    if (!config.apiKey) throw new Error("Missing provider secret");
    payload = notificationPayload(id, lead, config);
  } catch { await writeStatus({ notificationStatus: "not_configured" }); return; }
  let response;
  try {
    response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(15_000),
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `eduvision-enquiry/${createHash("sha256").update(id).digest("hex")}` },
      body: JSON.stringify(payload),
    });
  } catch { await writeStatus({ notificationStatus: "retrying" }); throw new Error("Notification provider unavailable; retry requested."); }
  if (!response.ok) {
    const retry = response.status === 429 || response.status === 409 || response.status >= 500;
    await writeStatus({ notificationStatus: retry ? "retrying" : "failed", notificationErrorCode: String(response.status) });
    if (retry) throw new Error(`Notification provider returned ${response.status}; retry requested.`);
    return;
  }
  const result = await response.json();
  if (typeof result.id !== "string" || !result.id) { await writeStatus({ notificationStatus: "retrying" }); throw new Error("Notification provider returned no message ID."); }
  await writeStatus({ notificationStatus: "sent", notificationMessageId: result.id, notificationErrorCode: "" });
}
