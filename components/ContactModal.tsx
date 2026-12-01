"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { z } from "zod";

const easeOut = [0.16, 1, 0.3, 1] as const;

type Status = "idle" | "sending" | "success" | "error";

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const schema = z.object({
    name: z.string().min(2, t("errors.name")).max(100, t("errors.name")),
    email: z.string().email(t("errors.email")),
    message: z.string().min(10, t("errors.message")).max(2000, t("errors.message")),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      reset();
      return;
    }

    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:not([tabindex="-1"]), input:not([tabindex="-1"]), textarea, [href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function onSubmit(data: FormValues) {
    setStatus("sending");
    const website = dialogRef.current?.querySelector<HTMLInputElement>('input[name="website"]')?.value ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      if (!res.ok) throw new Error("send_failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: easeOut }}
        >
          <button
            type="button"
            aria-label={t("close")}
            tabIndex={-1}
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="relative w-full max-w-lg rounded-2xl border border-ink/10 bg-paper p-6 shadow-[0_1px_2px_rgba(10,10,10,0.06),0_32px_64px_-24px_rgba(10,10,10,0.45)] sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-6">
              <h3
                id="contact-modal-title"
                className="font-display text-2xl leading-none tracking-tight sm:text-3xl"
              >
                {t("modalTitle")}
              </h3>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t("close")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-200 hover:border-ink/40 hover:bg-ink/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: easeOut }}
                className="flex flex-col gap-3 py-8 text-center"
              >
                <p className="font-display text-xl tracking-tight">{t("successTitle")}</p>
                <p className="font-sans text-sm text-smoke">{t("successBody")}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />
                <Field label={t("nameLabel")} error={errors.name?.message}>
                  <input
                    {...register("name")}
                    type="text"
                    autoComplete="name"
                    className={inputClass(!!errors.name)}
                  />
                </Field>
                <Field label={t("emailLabel")} error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    autoComplete="email"
                    className={inputClass(!!errors.email)}
                  />
                </Field>
                <Field label={t("messageLabel")} error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={5}
                    className={inputClass(!!errors.message)}
                  />
                </Field>

                {status === "error" && (
                  <p role="alert" className="font-sans text-sm text-red-600">
                    {t("errorBody")}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || status === "sending"}
                  className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-sans text-sm font-medium tracking-wide text-paper shadow-[0_1px_2px_rgba(10,10,10,0.15),0_8px_20px_-8px_rgba(10,10,10,0.45)] transition-transform duration-200 ease-out will-change-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {status === "sending" ? t("sending") : t("send")}
                  {status !== "sending" && (
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-sans text-xs font-medium tracking-[0.12em] text-smoke uppercase">
        {label}
      </span>
      {children}
      {error && (
        <span role="alert" className="font-sans text-xs text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border bg-paper px-4 py-3 font-sans text-sm text-ink transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
    hasError
      ? "border-red-500 focus-visible:ring-red-400"
      : "border-ink/15 focus-visible:ring-ink/40"
  }`;
}
