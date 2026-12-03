"use client";
import { cx } from "@/lib/class-names";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAdmin } from "@/features/admin/AdminProvider";
import AdminHeading from "@/features/admin/components/AdminHeading";
import { useEnquiries } from "./useEnquiries";
import { downloadEnquiries } from "./export";
import { indiaToday, statuses, type AdminLead } from "./types";
import EnquiryTable from "./EnquiryTable";
import EnquiryDetails from "./EnquiryDetails";
export default function EnquiriesPage() {
  const { demo, confirmLeave } = useAdmin(),
    data = useEnquiries(demo);
  const [search, setSearch] = useState(""),
    [status, setStatus] = useState("all"),
    [due, setDue] = useState(false),
    [selected, setSelected] = useState<AdminLead | null>(null);
  const visible = data.leads.filter(
    (l) =>
      (status === "all" || l.status === status) &&
      (!due ||
        (l.status !== "closed" &&
          l.followUpDate &&
          l.followUpDate <= indiaToday())) &&
      [l.name, l.email, l.phone, l.goal, l.assignedTo, l.message]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="Enquiries"
        description="Review requests, assign an advisor and keep track of the next conversation."
      />
      {data.error && (
        <p
          role="alert"
          className={cx(
            "u-features-admin-admin-error [&.u-features-admin-admin-error]:[padding:14px_18px]",
            "[&.u-features-admin-admin-error]:[border-radius:10px] [&.u-features-admin-admin-error]:[margin-bottom:22px]",
            "[&.u-features-admin-admin-error]:[font-size:0.9375rem] [&.u-features-admin-admin-error]:[line-height:1.65]",
            "[&.u-features-admin-admin-error]:[background:#fff0ed] [&.u-features-admin-admin-error]:[color:#8b3027]",
            "[&.u-features-admin-admin-error]:[border:1px_solid_#e8c4bd]",
          )}
        >
          {data.error}
        </p>
      )}
      {selected ? (
        <EnquiryDetails
          key={selected.id}
          lead={selected}
          busy={data.busy}
          onClose={() => setSelected(null)}
          onSave={async (changes) => {
            await data.save(selected, changes);
            setSelected({ ...selected, ...changes });
          }}
          onDelete={async () => {
            await data.remove(selected.id);
            setSelected(null);
          }}
        />
      ) : (
        <section
          className={cx(
            "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
            "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
            "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
            "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
            "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
            "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
            "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
            "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
            "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
          )}
        >
          <div
            className={cx(
              "u-features-admin-admin-toolbar [&.u-features-admin-admin-toolbar]:flex",
              "[&.u-features-admin-admin-toolbar]:items-end [&.u-features-admin-admin-toolbar]:flex-wrap",
              "[&.u-features-admin-admin-toolbar]:gap-4 [&.u-features-admin-admin-toolbar]:[margin-bottom:22px]",
              "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[flex:1]",
              "[&.u-features-admin-admin-toolbar_>_.u-features-admin-admin-field]:[min-width:160px]",
              "[&.u-features-admin-admin-toolbar_.u-features-admin-admin-search]:[flex:2]",
            )}
          >
            <div
              className={cx(
                "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid [&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2 [&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem] [&.u-features-admin-admin-field_label]:font-semibold" +
                  " " +
                  "u-features-admin-admin-search",
              )}
            >
              <label htmlFor="enquiry-search">Search loaded enquiries</label>
              <input
                id="enquiry-search"
                type="search"
                placeholder="Name, contact, service or advisor"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div
              className={cx(
                "u-features-admin-admin-field [&.u-features-admin-admin-field]:grid",
                "[&.u-features-admin-admin-field]:[align-content:start] [&.u-features-admin-admin-field]:gap-2",
                "[&.u-features-admin-admin-field]:min-w-0 [&.u-features-admin-admin-field_label]:[font-size:0.875rem]",
                "[&.u-features-admin-admin-field_label]:font-semibold",
              )}
            >
              <label htmlFor="enquiry-filter">Status</label>
              <select
                id="enquiry-filter"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">All statuses</option>
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <Button
              variant="secondary"
              disabled={!visible.length}
              onClick={() => downloadEnquiries(visible, demo)}
            >
              Export results
            </Button>
          </div>
          <label
            className={cx(
              "u-features-admin-admin-check [&.u-features-admin-admin-check]:flex",
              "[&.u-features-admin-admin-check]:items-center [&.u-features-admin-admin-check]:[gap:10px]",
              "[&.u-features-admin-admin-check]:[font-size:0.9375rem] [&.u-features-admin-admin-check]:py-3",
            )}
          >
            <input
              type="checkbox"
              checked={due}
              onChange={(e) => setDue(e.target.checked)}
            />
            Follow-ups due
          </label>
          {data.loading ? (
            <p role="status">Loading enquiries…</p>
          ) : (
            <EnquiryTable
              leads={visible}
              onSelect={(lead) => {
                if (confirmLeave()) setSelected(lead);
              }}
            />
          )}
          {data.hasMore && (
            <Button variant="secondary" onClick={data.loadMore}>
              Load more enquiries
            </Button>
          )}
          <p
            className={cx(
              "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
              "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
              "[&.u-features-admin-admin-help]:m-0",
              "mt-[16px]",
            )}
          >
            Showing {visible.length} of {data.leads.length} loaded enquiries.
            Exports include the current filtered results.
          </p>
        </section>
      )}
    </>
  );
}
