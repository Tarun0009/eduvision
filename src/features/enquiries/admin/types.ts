export const statuses = ["new", "contacted", "qualified", "closed"] as const;
export type LeadStatus = (typeof statuses)[number];
export type AdminLead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  country: string;
  interest: string;
  message: string;
  section: string;
  status: LeadStatus;
  createdAt: string;
  sourcePath: string;
  assignedTo: string;
  followUpDate: string;
  notes: string;
  notificationStatus: string;
};
export type FollowUp = Pick<
  AdminLead,
  "status" | "assignedTo" | "followUpDate" | "notes"
>;
export const demoLead: AdminLead = {
  id: "example-enquiry",
  name: "Example enquiry",
  email: "visitor@example.invalid",
  phone: "+91 9000000000",
  goal: "International Admissions",
  country: "",
  interest: "",
  message: "This is a fictional enquiry for trying the admin workflow.",
  section: "general",
  status: "new",
  createdAt: "",
  sourcePath: "/contact-us",
  assignedTo: "",
  followUpDate: "",
  notes: "",
  notificationStatus: "demo",
};
export function indiaToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export function validateFollowUp(value: FollowUp) {
  if (
    !statuses.includes(value.status) ||
    value.assignedTo.length > 100 ||
    value.notes.length > 5000
  )
    throw new Error("Check the enquiry status and field lengths.");
  if (
    value.followUpDate &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(value.followUpDate) ||
      new Date(value.followUpDate).toISOString().slice(0, 10) !==
        value.followUpDate)
  )
    throw new Error("Choose a valid follow-up date.");
}
