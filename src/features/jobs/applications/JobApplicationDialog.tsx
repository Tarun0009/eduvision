"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import type { Job } from "../types";
import ApplicationForm from "./ApplicationForm";

export default function JobApplicationDialog({
  job,
  preview = false,
  compact = false,
}: {
  job: Job;
  preview?: boolean;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  return (
    <>
      <Button
        className="relative z-10 w-full"
        size={compact ? "compact" : "default"}
        aria-label={compact ? `Apply now for ${job.title}` : undefined}
        aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          setOpen(true);
        }}
      >
        {compact
          ? "Apply now"
          : preview
            ? "Preview application form"
            : "Apply for this job"}
      </Button>
      {opened && (
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          dismissible={!submitting}
          closeLabel="Close application form"
          eyebrow="JOB APPLICATION"
          title="Your experience. Your next move."
          description={
            <>
              Apply for <strong>{job.title}</strong>
              {job.employer ? ` at ${job.employer}` : ""}. Share your experience
              and résumé for this vacancy.
            </>
          }
        >
          <p className="m-0 mb-6 text-xs leading-relaxed text-[#58707a]">
            You’ll receive an application reference. Keep the reference if you
            contact our team.
          </p>
          <ApplicationForm
            job={job}
            preview={preview || !job.confirmed}
            onSubmittingChange={setSubmitting}
          />
        </Modal>
      )}
    </>
  );
}
