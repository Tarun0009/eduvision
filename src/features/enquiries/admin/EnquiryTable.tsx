import { cx } from "@/lib/class-names";
import { Button } from "@/components/ui/Button";
import type { AdminLead } from "./types";
import styles from "@/features/admin/admin.styles";
export default function EnquiryTable({
  leads,
  onSelect,
}: {
  leads: AdminLead[];
  onSelect: (lead: AdminLead) => void;
}) {
  return (
    <div className={cx(styles.tableWrap)}>
      <table className={cx(styles.table)}>
        <thead>
          <tr>
            <th>Enquiry</th>
            <th>Service</th>
            <th>Follow-up</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => (
            <tr key={l.id}>
              <td>
                <strong>{l.name}</strong>
                <br />
                <a href={"mailto:" + l.email}>{l.email}</a>
                <br />
                <small>
                  {l.createdAt
                    ? new Date(l.createdAt).toLocaleDateString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })
                    : "Preview"}
                </small>
              </td>
              <td>
                {l.goal}
                <br />
                <small>
                  {[l.country, l.interest].filter(Boolean).join(" · ")}
                </small>
              </td>
              <td>
                {l.followUpDate || "Not scheduled"}
                <br />
                <small>{l.assignedTo || "Unassigned"}</small>
              </td>
              <td>
                <span className={cx(styles.badge)}>{l.status}</span>
              </td>
              <td>
                <Button variant="secondary" onClick={() => onSelect(l)}>
                  Manage
                </Button>
              </td>
            </tr>
          ))}
          {!leads.length && (
            <tr>
              <td colSpan={5}>No enquiries match these filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
