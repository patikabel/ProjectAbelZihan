"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Alert, Button, Card, Field, Input, Select, cn } from "@/components/ui";
import {
  IconArrowLeft,
  IconSparkle,
  IconCheck,
  IconUsers,
  IconPhone,
  IconReceipt,
} from "@/components/icons";
import { DAFTAR_KELAS, PRATINJAU } from "@/lib/mock";
import { rupiah, tanggalPanjang, NAMA_BULAN } from "@/lib/format";

const HARI_INI = new Date("2026-12-14T00:00:00");

export default function GenerateTagihanPage() {
  const router = useRouter();
  const [kelas, setKelas] = useState("VII A");
  const [bulan, setBulan] = useState("12");
  const [tahun, setTahun] = useState("2026");
  const [nominal, setNominal] = useState("150000");
  const [jatuhTempo, setJatuhTempo] = useState("2026-12-25");
  const [selesai, setSelesai] = useState(false);

  const nominalAngka = Number(nominal.replace(/\D/g, "")) || 0;

  const selisihHari = useMemo(() => {
    if (!jatuhTempo) return null;
    const d = new Date(jatuhTempo + "T00:00:00");
    return Math.round((d.getTime() - HARI_INI.getTime()) / 86_400_000);
  }, [jatuhTempo]);

  const terlaluDekat = selisihHari !== null && selisihHari < 3;
  const sudahLewat = selisihHari !== null && selisihHari < 0;
  const nominalSalah = nominalAngka <= 0;
  const bolehLanjut = !nominalSalah && !sudahLewat && jatuhTempo !== "";

  if (selesai) {
    return (
      <div className="mx-auto max-w-xl space-y-5">
        <Card className="text-center">
          <div className="flex flex-col items-center gap-3 py-6">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-soft text-sage">
              <IconCheck width={26} height={26} />
            </span>
            <div>
              <h2 className="text-[17px] font-extrabold tracking-tight text-ink">
                32 tagihan berhasil dibuat
              </h2>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-faint">
                Kelas {kelas} · {NAMA_BULAN[Number(bulan) - 1]} {tahun} ·{" "}
                {rupiah(nominalAngka)} per siswa
              </p>
            </div>

            <div className="mt-2 grid w-full grid-cols-3 gap-2">
              <SummaryPill label="Dibuat" value="32" tone="sage" />
              <SummaryPill label="Dilewati" value="0" tone="neutral" />
              <SummaryPill label="Gagal" value="0" tone="neutral" />
            </div>

            <div className="mt-3 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
              <Button variant="secondary" onClick={() => setSelesai(false)}>
                Buat Tagihan Lain
              </Button>
              <Button onClick={() => router.push("/tagihan")}>
                <IconReceipt width={15} height={15} />
                Lihat Daftar Tagihan
              </Button>
            </div>
          </div>
        </Card>

        <Alert tone="info" title="Pengingat akan berjalan otomatis">
          Sistem akan mengirim WhatsApp pada H-3, H-1, H+3, dan H+7 sebelum dan sesudah
          tanggal jatuh tempo, tanpa perlu Anda membuka website.
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Link
        href="/tagihan"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft hover:text-blush-700"
      >
        <IconArrowLeft width={15} height={15} />
        Kembali ke Tagihan
      </Link>

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        {/* Form */}
        <Card>
          <div className="border-b border-line pb-4">
            <h2 className="text-[15px] font-bold text-ink">Generate tagihan massal</h2>
            <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
              Satu form untuk seluruh siswa aktif di satu kelas.
            </p>
          </div>

          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Kelas" required>
                <Select value={kelas} onChange={(e) => setKelas(e.target.value)}>
                  {DAFTAR_KELAS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Bulan" required>
                <Select value={bulan} onChange={(e) => setBulan(e.target.value)}>
                  {NAMA_BULAN.map((b, i) => (
                    <option key={b} value={String(i + 1)}>
                      {b}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Tahun" required>
                <Select value={tahun} onChange={(e) => setTahun(e.target.value)}>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                </Select>
              </Field>
            </div>

            <Field
              label="Nominal per siswa"
              required
              error={nominalSalah ? "Nominal harus lebih dari 0." : ""}
              hint="Bilangan bulat rupiah, tanpa desimal."
            >
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-ink-faint">
                  Rp
                </span>
                <Input
                  value={nominal}
                  onChange={(e) => setNominal(e.target.value.replace(/[^\d]/g, ""))}
                  inputMode="numeric"
                  className="pl-10"
                  placeholder="150000"
                />
              </div>
            </Field>

            <Field
              label="Tanggal jatuh tempo"
              required
              error={sudahLewat ? "Jatuh tempo tidak boleh di masa lalu." : ""}
            >
              <Input
                type="date"
                value={jatuhTempo}
                onChange={(e) => setJatuhTempo(e.target.value)}
              />
            </Field>

            {terlaluDekat && !sudahLewat && (
              <Alert tone="warning" title="Jatuh tempo kurang dari 3 hari">
                Pengingat H-3 tidak akan pernah terkirim untuk tagihan ini. Hanya H-1,
                H+3, dan H+7 yang akan berjalan.
              </Alert>
            )}

            <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
              <Button variant="secondary" onClick={() => router.push("/tagihan")}>
                Batal
              </Button>
              <Button disabled={!bolehLanjut} onClick={() => setSelesai(true)}>
                <IconSparkle width={15} height={15} />
                Buat {PRATINJAU.akanDibuat} Tagihan
              </Button>
            </div>
          </div>
        </Card>

        {/* Pratinjau */}
        <div className="space-y-3 lg:sticky lg:top-24 lg:self-start">
          <Card className="bg-gradient-to-b from-blush-50 to-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-blush-600 shadow-soft">
                <IconSparkle width={15} height={15} />
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-ink">Pratinjau</p>
                <p className="text-[11px] text-ink-faint">
                  {kelas} · {NAMA_BULAN[Number(bulan) - 1]} {tahun}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <PreviewRow
                icon={<IconUsers width={14} height={14} />}
                label="Siswa aktif"
                value={PRATINJAU.siswaAktif}
                tone="neutral"
              />
              <PreviewRow
                icon={<IconReceipt width={14} height={14} />}
                label="Sudah punya tagihan"
                value={PRATINJAU.akanDilewati}
                note="dilewati"
                tone="neutral"
              />
              <PreviewRow
                icon={<IconPhone width={14} height={14} />}
                label="Nomor belum valid"
                value={PRATINJAU.nomorTidakValid}
                note="tetap ditagih"
                tone="amber"
              />
            </div>

            <div className="mt-4 rounded-xl border border-blush-200 bg-white px-3.5 py-3">
              <p className="text-[10.5px] font-bold uppercase tracking-wide text-blush-600">
                Akan dibuat
              </p>
              <p className="mt-0.5 text-[24px] font-extrabold leading-none tracking-tight text-ink">
                {PRATINJAU.akanDibuat}
                <span className="ml-1 text-[12px] font-semibold text-ink-faint">
                  tagihan
                </span>
              </p>
              <p className="mt-1.5 text-[11.5px] text-ink-soft">
                Total nilai{" "}
                <span className="font-bold text-ink">
                  {rupiah(PRATINJAU.akanDibuat * nominalAngka)}
                </span>
              </p>
            </div>

            {jatuhTempo && !sudahLewat && (
              <p className="mt-3 text-[11.5px] leading-relaxed text-ink-faint">
                Jatuh tempo{" "}
                <span className="font-semibold text-ink-soft">
                  {tanggalPanjang(jatuhTempo)}
                </span>
                {selisihHari !== null && ` · ${selisihHari} hari lagi`}
              </p>
            )}
          </Card>

          <div className="rounded-xl border border-line bg-white/60 px-3.5 py-3">
            <p className="text-[11px] leading-relaxed text-ink-faint">
              Generate bersifat idempoten — menekan tombol dua kali tidak akan menghasilkan
              tagihan ganda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewRow({
  icon,
  label,
  value,
  note,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  note?: string;
  tone: "neutral" | "amber";
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-lg bg-white/70 px-3 py-2">
      <div className="flex items-center gap-2 text-ink-soft">
        <span className={tone === "amber" ? "text-amber" : "text-blush-500"}>{icon}</span>
        <span className="text-[12px] font-medium">{label}</span>
      </div>
      <div className="text-right">
        <span className="text-[13px] font-bold text-ink">{value}</span>
        {note && <span className="ml-1 text-[10.5px] text-ink-faint">{note}</span>}
      </div>
    </div>
  );
}

function SummaryPill({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "sage" | "neutral";
}) {
  const map = {
    sage: "bg-sage-soft text-sage",
    neutral: "bg-blush-100 text-ink-soft",
  } as const;
  return (
    <div className={cn("rounded-xl px-3 py-2.5", map[tone])}>
      <p className="text-[10.5px] font-bold uppercase tracking-wide opacity-75">{label}</p>
      <p className="mt-0.5 text-[17px] font-extrabold leading-none">{value}</p>
    </div>
  );
}
