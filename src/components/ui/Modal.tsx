"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  description?: ReactNode;
  dismissible?: boolean;
  closeLabel?: string;
  children: ReactNode;
};

export default function Modal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  dismissible = true,
  closeLabel = "Close dialog",
  children,
}: ModalProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressedOutside = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const padding =
        parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${padding + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
    element.showModal();
    heading.current?.focus({ preventScroll: true });

    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open]);

  function isOutside(clientX: number, clientY: number) {
    const bounds = dialog.current?.getBoundingClientRect();
    return Boolean(
      bounds &&
        (clientX < bounds.left ||
          clientX > bounds.right ||
          clientY < bounds.top ||
          clientY > bounds.bottom),
    );
  }

  if (typeof document === "undefined") return null;

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        if (dismissible) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            "a[href], button, input, select, textarea, [tabindex]",
          ),
        ).filter(
          (element) =>
            element.tabIndex >= 0 &&
            !element.matches(":disabled, [hidden], [inert]") &&
            element.getClientRects().length > 0,
        );
        const first = focusable[0];
        const last = focusable.at(-1);
        if (!first) {
          event.preventDefault();
          heading.current?.focus();
        } else if (!focusable.includes(document.activeElement as HTMLElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event.clientX, event.clientY);
      }}
      onPointerUp={(event) => {
        if (
          dismissible &&
          pressedOutside.current &&
          isOutside(event.clientX, event.clientY)
        ) {
          onClose();
        }
        pressedOutside.current = false;
      }}
      className="fixed inset-0 m-auto max-h-[min(900px,calc(100dvh_-_32px))] w-[min(760px,calc(100vw_-_32px))] max-w-none overflow-hidden rounded-3xl border border-[#dce7e3] bg-white p-0 text-[#123158] shadow-[0_32px_100px_#071e3840] open:flex open:flex-col backdrop:bg-[#071e3880] backdrop:backdrop-blur-sm max-[600px]:rounded-2xl"
    >
      <header className="relative shrink-0 border-b border-[#e3ece9] px-7 pt-6 pb-5 max-[600px]:px-5 max-[600px]:pt-5">
        {eyebrow && (
          <p className="m-0 mb-2 pr-12 text-xs font-semibold tracking-[.08em] text-[#08676b]">
            {eyebrow}
          </p>
        )}
        <h2
          ref={heading}
          id={`${id}-title`}
          tabIndex={-1}
          className="m-0 pr-12 text-2xl leading-tight tracking-[-.025em] outline-none max-[600px]:text-xl"
        >
          {title}
        </h2>
        {description && (
          <p
            id={`${id}-description`}
            className="m-0 mt-3 pr-8 text-sm leading-relaxed text-[#50647d]"
          >
            {description}
          </p>
        )}
        <button
          type="button"
          aria-label={closeLabel}
          disabled={!dismissible}
          onClick={onClose}
          className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-transparent bg-white text-[#365563] transition-colors hover:border-[#c6dcd6] hover:bg-[#eef5f4] hover:text-[#08676b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08676b] disabled:cursor-wait disabled:opacity-40 motion-reduce:transition-none max-[600px]:top-3 max-[600px]:right-3"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
      </header>
      <div className="min-h-0 overflow-y-auto overscroll-contain px-7 py-6 max-[600px]:px-5 max-[600px]:py-5">
        {children}
      </div>
    </dialog>,
    document.body,
  );
}
