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
import styles from "@/features/admin/admin.styles";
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
        <p role="alert" className={cx(styles.error)}>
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
        <section className={cx(styles.card)}>
          <div className={cx(styles.toolbar)}>
            <div className={cx(styles.field + " " + styles.search)}>
              <label htmlFor="enquiry-search">Search loaded enquiries</label>
              <input
                id="enquiry-search"
                type="search"
                placeholder="Name, contact, service or advisor"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className={cx(styles.field)}>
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
          <label className={cx(styles.check)}>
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
          <p className={cx(styles.help, "mt-[16px]")}>
            Showing {visible.length} of {data.leads.length} loaded enquiries.
            Exports include the current filtered results.
          </p>
        </section>
      )}
    </>
  );
}
