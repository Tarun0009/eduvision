import { cx } from "@/lib/class-names";
import { Button } from "@/components/ui/Button";
import type { AdminLead } from "./types";
export default function EnquiryTable({
  leads,
  onSelect,
}: {
  leads: AdminLead[];
  onSelect: (lead: AdminLead) => void;
}) {
  return (
    <div
      className={cx(
        "u-features-admin-admin-tableWrap [&.u-features-admin-admin-tableWrap]:overflow-x-auto",
        "[&.u-features-admin-admin-tableWrap]:[border:1px_solid_var(--admin-line)]",
        "[&.u-features-admin-admin-tableWrap]:[border-radius:12px]",
      )}
    >
      <table
        className={cx(
          "u-features-admin-admin-table [&.u-features-admin-admin-table_small]:block",
          "[&.u-features-admin-admin-table_small]:[color:#536c73] [&.u-features-admin-admin-table_small]:[margin-top:6px]",
          "[&.u-features-admin-admin-table]:w-full [&.u-features-admin-admin-table]:[border-collapse:collapse]",
          "[&.u-features-admin-admin-table]:text-left [&.u-features-admin-admin-table]:[font-size:0.9375rem]",
          "[&.u-features-admin-admin-table_th]:[background:var(--paper)]",
          "[&.u-features-admin-admin-table_th]:[font-size:0.875rem] [&.u-features-admin-admin-table_th]:font-semibold",
          "[&.u-features-admin-admin-table_th]:p-4",
          "[&.u-features-admin-admin-table_th]:[border-bottom:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-table_th]:[vertical-align:top] [&.u-features-admin-admin-table_td]:p-4",
          "[&.u-features-admin-admin-table_td]:[border-bottom:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-table_td]:[vertical-align:top]",
          "[&.u-features-admin-admin-table_tr:last-child_td]:[border-bottom:0]",
          "[&.u-features-admin-admin-table_td]:[min-width:110px] [&.u-features-admin-admin-table_td]:[max-width:320px]",
          "[&.u-features-admin-admin-table_td]:[overflow-wrap:anywhere] [&.u-features-admin-admin-table_a]:[color:#08676b]",
          "[&.u-features-admin-admin-table_a]:underline [&.u-features-admin-admin-table_a]:[text-underline-offset:4px]",
        )}
      >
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
                <span
                  className={cx(
                    "u-features-admin-admin-badge [&.u-features-admin-admin-badge]:inline-block",
                    "[&.u-features-admin-admin-badge]:[padding:4px_10px] [&.u-features-admin-admin-badge]:[border-radius:20px]",
                    "[&.u-features-admin-admin-badge]:[background:var(--paper)] [&.u-features-admin-admin-badge]:[color:#305d4a]",
                    "[&.u-features-admin-admin-badge]:[font-size:0.8125rem] [&.u-features-admin-admin-badge]:font-semibold",
                  )}
                >
                  {l.status}
                </span>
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
