"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Field, Input, Alert, cn } from "@/components/ui";
import {
  IconSparkle,
  IconMail,
  IconLock,
  IconEye,
  IconEyeOff,
  IconMessage,
  IconClock,
  IconCheck,
} from "@/components/icons";
import { SEKOLAH } from "@/lib/mock";
import { setSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("ratna@sekolah.id");
  const [password, setPassword] = useState("rahasia123");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Email dan password wajib diisi.");
      return;
    }
    setLoading(true);
    setSession();
    window.setTimeout(() => {
      router.replace("/dashboard");
      router.refresh();
    }, 400);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Panel kiri — branding */}
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-blush-100 via-blush-50 to-blush-200 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blush-300/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-blush-400/25 blur-3xl"
        />

        <div className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-soft">
            <IconSparkle width={19} height={19} />
          </span>
          <div className="leading-tight">
            <p className="text-[14px] font-extrabold tracking-tight text-ink">SPP Reminder</p>
            <p className="text-[11px] font-medium text-ink-faint">
              Pengingat SPP via WhatsApp
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-tight text-ink">
            Tagih SPP tanpa
            <br />
            mengejar orang tua.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-ink-soft">
            Bendahara input sekali di awal bulan. Sistem yang mengingatkan lewat
            WhatsApp pada H-3, H-1, H+3, dan H+7 — tanpa pesan dobel.
          </p>

          <ul className="mt-8 space-y-3.5">
            {[
              {
                icon: IconMessage,
                title: "Orang tua tidak perlu aplikasi",
                desc: "Cukup terima WhatsApp. Tidak ada akun, tidak ada login.",
              },
              {
                icon: IconClock,
                title: "Berjalan sendiri tiap 08.00 WIB",
                desc: "Bendahara tidak perlu membuka website untuk menagih.",
              },
              {
                icon: IconCheck,
                title: "Setiap pengiriman tercatat",
                desc: "Berhasil atau gagal, semuanya punya bukti audit.",
              },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <li key={f.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/70 text-blush-600 shadow-soft">
                    <Icon width={15} height={15} />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-bold text-ink">{f.title}</p>
                    <p className="text-[11.5px] leading-relaxed text-ink-soft/80">
                      {f.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="relative text-[11px] font-medium text-ink-faint">
          {SEKOLAH.nama} · Tahun ajaran {SEKOLAH.tahunAjaran}
        </p>
      </section>

      {/* Panel kanan — form */}
      <section className="flex items-center justify-center bg-canvas px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-soft">
              <IconSparkle width={19} height={19} />
            </span>
            <div className="leading-tight">
              <p className="text-[14px] font-extrabold tracking-tight text-ink">
                SPP Reminder
              </p>
              <p className="text-[11px] font-medium text-ink-faint">
                Pengingat SPP via WhatsApp
              </p>
            </div>
          </div>

          <h1 className="text-[22px] font-extrabold tracking-tight text-ink">
            Masuk ke akun bendahara
          </h1>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-faint">
            Hanya bendahara yang memiliki akun. Orang tua tidak pernah login.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <Field label="Email" required>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
                  <IconMail width={16} height={16} />
                </span>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@sekolah.id"
                  className="pl-10"
                  autoComplete="username"
                />
              </div>
            </Field>

            <Field label="Password" required>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
                  <IconLock width={16} height={16} />
                </span>
                <Input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10 pr-11"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-faint transition-colors hover:bg-blush-100 hover:text-blush-700"
                >
                  {show ? <IconEyeOff width={16} height={16} /> : <IconEye width={16} height={16} />}
                </button>
              </div>
            </Field>

            {error && (
              <Alert tone="danger" title={error} />
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Memeriksa…
                </>
              ) : (
                "Masuk"
              )}
            </Button>
          </form>

          <div
            className={cn(
              "mt-6 rounded-xl border border-blush-200 bg-blush-50 px-3.5 py-3",
            )}
          >
            <p className="text-[11px] font-bold uppercase tracking-wide text-blush-600">
              Mode pratinjau UI
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-soft">
              Tampilan ini belum terhubung ke database. Klik{" "}
              <span className="font-semibold text-ink">Masuk</span> dengan email dan
              password apa pun untuk melihat dashboard.
            </p>
          </div>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-ink-faint">
            Lupa password? Hubungi tim pengembang sekolah.
            <br />
            Fitur reset mandiri belum tersedia.
          </p>
        </div>
      </section>
    </div>
  );
}
