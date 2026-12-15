"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  IconDashboard,
  IconUsers,
  IconReceipt,
  IconMessage,
  IconChart,
  IconMenu,
  IconX,
  IconLogout,
  IconSparkle,
} from "./icons";
import { cn } from "./ui";
import { BENDAHARA, SEKOLAH } from "@/lib/mock";
import { clearSession } from "@/lib/auth";
import { SessionGuard } from "./session-guard";

const NAV = [
  { href: "/dashboard", label: "Beranda", icon: IconDashboard, desc: "Apa yang perlu dikerjakan" },
  { href: "/siswa", label: "Data Siswa", icon: IconUsers, desc: "Kelola siswa dan nomor orang tua" },
  { href: "/tagihan", label: "Tagihan", icon: IconReceipt, desc: "Buat, lunasi, dan batalkan tagihan" },
  { href: "/notifikasi", label: "Log Notifikasi", icon: IconMessage, desc: "Bukti pengiriman WhatsApp" },
  { href: "/laporan", label: "Laporan", icon: IconChart, desc: "Rekap bulanan per kelas" },
];

function pageMeta(pathname: string) {
  if (pathname.startsWith("/siswa/impor"))
    return { title: "Impor Siswa", parent: "Data Siswa" };
  if (pathname.startsWith("/siswa/baru"))
    return { title: "Tambah Siswa", parent: "Data Siswa" };
  if (pathname.startsWith("/siswa"))
    return { title: "Data Siswa", parent: null };
  if (pathname.startsWith("/tagihan/generate"))
    return { title: "Generate Tagihan Massal", parent: "Tagihan" };
  if (pathname.startsWith("/tagihan"))
    return { title: "Tagihan SPP", parent: null };
  if (pathname.startsWith("/notifikasi"))
    return { title: "Log Notifikasi", parent: null };
  if (pathname.startsWith("/laporan"))
    return { title: "Laporan Bulanan", parent: null };
  return { title: "Beranda", parent: null };
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const meta = pageMeta(pathname);

  function keluar() {
    clearSession();
    window.location.replace("/login");
  }

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3">
      {NAV.map((item) => {
        const active = pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all",
              active
                ? "bg-blush-100 text-blush-700 shadow-[inset_0_0_0_1px_rgba(182,87,116,0.14)]"
                : "text-ink-soft hover:bg-blush-50 hover:text-ink",
            )}
          >
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                active
                  ? "bg-blush-500 text-white shadow-soft"
                  : "bg-blush-50 text-blush-500 group-hover:bg-white",
              )}
            >
              <Icon width={16} height={16} />
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const brand = (
    <div className="flex items-center gap-2.5 px-6 pb-6 pt-6">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-soft">
        <IconSparkle width={19} height={19} />
      </span>
      <div className="leading-tight">
        <p className="text-[14px] font-extrabold tracking-tight text-ink">SPP Reminder</p>
        <p className="text-[11px] font-medium text-ink-faint">Pengingat SPP via WhatsApp</p>
      </div>
    </div>
  );

  const footer = (
    <div className="px-3 pb-4">
      <div className="rounded-xl border border-line bg-blush-50/70 px-3 py-2.5">
        <p className="text-[11px] font-bold uppercase tracking-wide text-blush-600">
          {SEKOLAH.tahunAjaran}
        </p>
        <p className="mt-0.5 text-[12px] font-semibold leading-snug text-ink">
          {SEKOLAH.nama}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas">
      <SessionGuard />
      {/* Sidebar desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-surface lg:flex">
        {brand}
        {nav}
        {footer}
      </aside>

      {/* Drawer mobile */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="animate-fade absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <aside className="animate-fade absolute inset-y-0 left-0 flex w-72 flex-col border-r border-line bg-surface">
            <div className="flex items-center justify-between pr-3">
              {brand}
              <button
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-faint hover:bg-blush-100"
              >
                <IconX width={17} height={17} />
              </button>
            </div>
            {nav}
            {footer}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
            <button
              onClick={() => setOpen(true)}
              aria-label="Buka menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-soft hover:bg-blush-100 lg:hidden"
            >
              <IconMenu width={18} height={18} />
            </button>

            <div className="min-w-0 flex-1">
              {meta.parent && (
                <p className="text-[11px] font-semibold text-ink-faint">{meta.parent}</p>
              )}
              <h1 className="truncate text-[16px] font-extrabold tracking-tight text-ink">
                {meta.title}
              </h1>
            </div>

            <div className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              <span className="text-[11.5px] font-semibold text-ink-soft">
                Desember 2026
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden text-right sm:block">
                <p className="text-[12.5px] font-bold leading-tight text-ink">
                  {BENDAHARA.nama}
                </p>
                <p className="text-[11px] leading-tight text-ink-faint">{BENDAHARA.peran}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-200 text-[12px] font-extrabold text-blush-700">
                RP
              </span>
              <button
                onClick={keluar}
                aria-label="Keluar"
                title="Keluar"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-ink-faint transition-colors hover:bg-blush-100 hover:text-blush-700"
              >
                <IconLogout width={16} height={16} />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <div className="animate-rise">{children}</div>
        </main>
      </div>
    </div>
  );
}
