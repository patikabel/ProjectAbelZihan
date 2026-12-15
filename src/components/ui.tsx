"use client";

import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { IconWarning, IconCheck, IconChevronLeft, IconChevronRight } from "./icons";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ── Button ────────────────────────────────────────────── */

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success";
type ButtonSize = "sm" | "md";

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-blush-500 text-white shadow-soft hover:bg-blush-600 active:bg-blush-700 disabled:bg-blush-300",
  secondary:
    "bg-white text-ink border border-line-strong hover:bg-blush-50 hover:border-blush-300 disabled:text-ink-faint",
  ghost:
    "bg-transparent text-ink-soft hover:bg-blush-100 hover:text-blush-700 disabled:text-ink-faint",
  danger:
    "bg-white text-coral border border-coral/30 hover:bg-coral-soft disabled:text-coral/40",
  success:
    "bg-sage text-white shadow-soft hover:brightness-95 disabled:opacity-50",
};

const BUTTON_SIZE: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px] gap-1.5 rounded-xl",
  md: "h-11 px-5 text-sm gap-2 rounded-xl",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all duration-150",
        "disabled:cursor-not-allowed",
        BUTTON_VARIANT[variant],
        BUTTON_SIZE[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({
  children,
  className,
  ...props
}: { children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-soft",
        "transition-colors hover:bg-blush-100 hover:text-blush-700 disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ── Badge ─────────────────────────────────────────────── */

type BadgeTone = "success" | "warning" | "danger" | "neutral" | "info" | "blush";

const BADGE_TONE: Record<BadgeTone, string> = {
  success: "bg-sage-soft text-sage",
  warning: "bg-amber-soft text-amber",
  danger: "bg-coral-soft text-coral",
  neutral: "bg-blush-100 text-ink-soft",
  info: "bg-sky-soft text-sky",
  blush: "bg-blush-100 text-blush-700",
};

export function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold leading-none",
        BADGE_TONE[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}

/* ── Card ──────────────────────────────────────────────── */

export function Card({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface shadow-soft",
        padded && "p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div>
        <h2 className="text-[15px] font-bold tracking-tight text-ink">{title}</h2>
        {description && (
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-faint">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

/* ── Form ──────────────────────────────────────────────── */

export function Field({
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 flex items-center gap-1 text-[12.5px] font-semibold text-ink-soft">
        {label}
        {required && <span className="text-blush-500">*</span>}
      </span>
      {children}
      {hint && !error && (
        <span className="mt-1.5 block text-[11.5px] leading-relaxed text-ink-faint">
          {hint}
        </span>
      )}
      {error && (
        <span className="mt-1.5 block text-[11.5px] font-medium text-coral">{error}</span>
      )}
    </label>
  );
}

const FIELD_BASE =
  "w-full rounded-xl border border-line-strong bg-white px-3.5 text-sm text-ink placeholder:text-ink-faint/70 transition-colors hover:border-blush-300 focus:border-blush-400 focus:outline-none focus:ring-4 focus:ring-blush-200/50 disabled:bg-blush-50 disabled:text-ink-faint";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(FIELD_BASE, "h-11", className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(FIELD_BASE, "py-2.5", className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={cn(FIELD_BASE, "h-11 appearance-none pr-10", className)}
        {...props}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9.5 6 6 6-6" />
        </svg>
      </span>
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(FIELD_BASE, "h-11 pl-10")}
      />
    </div>
  );
}

/* ── Alert ─────────────────────────────────────────────── */

type AlertTone = "warning" | "danger" | "info" | "success";

const ALERT_TONE: Record<AlertTone, { box: string; icon: string }> = {
  warning: { box: "border-amber/25 bg-amber-soft text-amber", icon: "text-amber" },
  danger: { box: "border-coral/25 bg-coral-soft text-coral", icon: "text-coral" },
  info: { box: "border-sky/25 bg-sky-soft text-sky", icon: "text-sky" },
  success: { box: "border-sage/25 bg-sage-soft text-sage", icon: "text-sage" },
};

export function Alert({
  tone = "warning",
  title,
  children,
  action,
}: {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  const t = ALERT_TONE[tone];
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl border px-4 py-3.5", t.box)}>
      <span className={cn("mt-0.5 shrink-0", t.icon)}>
        {tone === "success" ? <IconCheck width={18} height={18} /> : <IconWarning width={18} height={18} />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold leading-snug">{title}</p>
        {children && (
          <div className="mt-0.5 text-[12.5px] leading-relaxed opacity-80">{children}</div>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ── Table ─────────────────────────────────────────────── */

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[13px]">{children}</table>
    </div>
  );
}

export function Th({
  children,
  className,
  align = "left",
}: {
  children?: ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
}) {
  return (
    <th
      className={cn(
        "whitespace-nowrap border-b border-line px-4 py-3 text-[11.5px] font-bold uppercase tracking-wide text-ink-faint",
        align === "right" && "text-right",
        align === "center" && "text-center",
        className,
      )}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  className,
  align = "left",
}: {
  children?: ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
}) {
  return (
    <td
      className={cn(
        "border-b border-line/70 px-4 py-3 align-middle text-ink-soft",
        align === "right" && "text-right",
        align === "center" && "text-center",
        className,
      )}
    >
      {children}
    </td>
  );
}

/* ── Empty state ───────────────────────────────────────── */

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-100 text-blush-500">
        <IconCheck width={22} height={22} />
      </div>
      <div>
        <p className="text-[14px] font-bold text-ink">{title}</p>
        {description && (
          <p className="mt-1 max-w-sm text-[12.5px] leading-relaxed text-ink-faint">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

/* ── Progress ──────────────────────────────────────────── */

export function ProgressBar({
  value,
  tone = "blush",
  className,
}: {
  value: number;
  tone?: "blush" | "sage" | "amber";
  className?: string;
}) {
  const bg =
    tone === "sage" ? "bg-sage" : tone === "amber" ? "bg-amber" : "bg-blush-400";
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-blush-100", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-500", bg)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

/* ── Pagination ────────────────────────────────────────── */

export function Pagination({
  page,
  totalPage,
  total,
  perPage,
  onPageChange,
}: {
  page: number;
  totalPage: number;
  total: number;
  perPage: number;
  onPageChange: (page: number) => void;
}) {
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(page * perPage, total);
  const awal = Math.max(1, Math.min(page - 2, totalPage - 4));
  const nomor = Array.from(
    { length: Math.min(totalPage, 5) },
    (_, i) => awal + i,
  );
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
      <p className="text-[12px] text-ink-faint">
        Menampilkan <span className="font-semibold text-ink-soft">{from}–{to}</span> dari{" "}
        <span className="font-semibold text-ink-soft">{total}</span>
      </p>
      <div className="flex items-center gap-1">
        <IconButton
          aria-label="Halaman sebelumnya"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <IconChevronLeft width={16} height={16} />
        </IconButton>
        {awal > 1 && <span className="px-1 text-ink-faint">…</span>}
        {nomor.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onPageChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={cn(
              "flex h-9 min-w-9 items-center justify-center rounded-xl px-2 text-[12.5px] font-semibold transition-colors",
              n === page
                ? "bg-blush-500 text-white"
                : "text-ink-soft hover:bg-blush-100",
            )}
          >
            {n}
          </button>
        ))}
        {totalPage > 5 && <span className="px-1 text-ink-faint">…</span>}
        <IconButton
          aria-label="Halaman berikutnya"
          disabled={page >= totalPage}
          onClick={() => onPageChange(page + 1)}
        >
          <IconChevronRight width={16} height={16} />
        </IconButton>
      </div>
    </div>
  );
}
