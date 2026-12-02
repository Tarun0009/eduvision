import type { AdminLead } from "./types";
export function enquiryCsv(leads: AdminLead[]) {
  const cell = (value: string) =>
    '"' +
    (/^[\s]*[=+@-]/.test(value) ? "'" : "") +
    value.replaceAll('"', '""') +
    '"';
  const rows = [
    [
      "Reference",
      "Name",
      "Email",
      "Phone",
      "Service",
      "Message",
      "Status",
      "Advisor",
      "Follow-up",
      "Notes",
      "Source",
      "Received",
    ],
    ...leads.map((l) => [
      l.id,
      l.name,
      l.email,
      l.phone,
      l.goal,
      l.message,
      l.status,
      l.assignedTo,
      l.followUpDate,
      l.notes,
      l.sourcePath,
      l.createdAt,
    ]),
  ];
  return "\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n");
}
export function downloadEnquiries(leads: AdminLead[], demo: boolean) {
  const url = URL.createObjectURL(
    new Blob([enquiryCsv(leads)], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = demo ? "preview-enquiries.csv" : "eduvision-enquiries.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
