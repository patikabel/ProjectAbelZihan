"use client";

import Link from "next/link";
import { Badge, Button, Card, cn } from "@/components/ui";
import {
  IconCheck,
  IconWarning,
  IconChevronRight,
  IconSparkle,
} from "@/components/icons";
import { DAFTAR_SISWA, DAFTAR_TAGIHAN, STATUS_PENGINGAT } from "@/lib/mock";
import { rupiah, waktuLog, NAMA_BULAN } from "@/lib/format";

export default function BerandaPage() {
  const siswaAktif = DAFTAR_SISWA.filter((s) => s.aktif);
  const nomorInvalid = siswaAktif.filter((s) => !s.nomorValid).length;

  const tagihanBulanIni = DAFTAR_TAGIHAN.filter(
    (t) => t.bulan === 12 && t.tahun === 2026,
  );
  const belumBayar = tagihanBulanIni.filter((t) => t.status === "belum_bayar");
  const nominalTunggakan = belumBayar.reduce((s, t) => s + t.nominal, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[20px] font-extrabold tracking-tight text-ink">
          Halo, Ratna
        </h2>
        <p className="mt-1 text-[13px] text-ink-faint">
          Bulan {NAMA_BULAN[11]} 2026. Ini yang perlu Anda kerjakan.
        </p>
      </div>

      {/* Tiga langkah manual */}
      <div className="space-y-3">
        <StepCard
          number={1}
          title="Data siswa"
          status="done"
          summary={`${siswaAktif.length} siswa aktif`}
          note={
            nomorInvalid > 0
              ? `${nomorInvalid} nomor WhatsApp belum valid`
              : "Semua nomor WhatsApp valid"
          }
          noteTone={nomorInvalid > 0 ? "warning" : "normal"}
          actionLabel="Kelola Siswa"
          href="/siswa"
        />

        <StepCard
          number={2}
          title={`Buat tagihan ${NAMA_BULAN[11]}`}
          status="done"
          summary={`${tagihanBulanIni.length} tagihan sudah dibuat`}
          note="Buat sekaligus untuk satu kelas"
          actionLabel="Lihat Tagihan"
          href="/tagihan"
          extraLabel="Generate Massal"
          extraHref="/tagihan/generate"
        />

        <StepCard
          number={3}
          title="Tandai lunas"
          status={belumBayar.length > 0 ? "todo" : "done"}
          summary={
            belumBayar.length > 0
              ? `${belumBayar.length} siswa belum bayar`
              : "Semua tagihan sudah lunas"
          }
          note={
            belumBayar.length > 0
              ? `Total tunggakan ${rupiah(nominalTunggakan)}`
              : "Tidak ada yang perlu ditindak"
          }
          actionLabel="Lihat Tagihan"
          href="/tagihan"
        />
      </div>

      {/* Sistem bekerja sendiri */}
      <Card className="border-blush-200 bg-blush-50/60">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-blush-600 shadow-soft">
            <IconSparkle width={16} height={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold text-ink">Sistem bekerja sendiri</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">
              Setiap hari pukul 08.00 WIB sistem mengirim pengingat WhatsApp pada
              H-3, H-1, H+3, dan H+7. Anda tidak perlu membuka website untuk itu.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone="success" dot>
                {STATUS_PENGINGAT.sukses} terkirim
              </Badge>
              <Badge tone="danger" dot>
                {STATUS_PENGINGAT.gagal} gagal
              </Badge>
              <Badge tone="neutral" dot>
                {STATUS_PENGINGAT.dilewati} dilewati
              </Badge>
              <span className="text-[11.5px] text-ink-faint">
                {waktuLog(STATUS_PENGINGAT.terakhirBerjalan)} WIB
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-blush-200 pt-3">
          <p className="text-[11.5px] text-ink-faint">
            Hanya perlu dibuka kalau ada pengingat yang gagal.
          </p>
          <Link
            href="/notifikasi"
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-blush-700 hover:underline"
          >
            Lihat log
            <IconChevronRight width={13} height={13} />
          </Link>
        </div>
      </Card>
    </div>
  );
}

/* ── Kartu langkah ─────────────────────────────────────── */

function StepCard({
  number,
  title,
  status,
  summary,
  note,
  noteTone = "normal",
  actionLabel,
  href,
  extraLabel,
  extraHref,
}: {
  number: number;
  title: string;
  status: "done" | "todo";
  summary: string;
  note?: string;
  noteTone?: "normal" | "warning";
  actionLabel: string;
  href: string;
  extraLabel?: string;
  extraHref?: string;
}) {
  const done = status === "done";
  return (
    <Card
      className={cn(
        "flex flex-wrap items-center gap-4 transition-shadow",
        !done && "border-blush-300 shadow-lift",
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold",
          done ? "bg-blush-100 text-blush-600" : "bg-blush-500 text-white shadow-soft",
        )}
      >
        {number}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[14px] font-bold text-ink">{title}</p>
          {done ? (
            <Badge tone="success">
              <IconCheck width={11} height={11} />
              Selesai
            </Badge>
          ) : (
            <Badge tone="warning">
              <IconWarning width={11} height={11} />
              Perlu dikerjakan
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-[12.5px] text-ink-soft">{summary}</p>
        {note && (
          <p
            className={cn(
              "mt-0.5 text-[11.5px]",
              noteTone === "warning" ? "text-amber" : "text-ink-faint",
            )}
          >
            {note}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {extraLabel && extraHref && (
          <Link href={extraHref}>
            <Button variant="secondary" size="sm">
              {extraLabel}
            </Button>
          </Link>
        )}
        <Link href={href}>
          <Button size="sm" variant={done ? "secondary" : "primary"}>
            {actionLabel}
            <IconChevronRight width={14} height={14} />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
