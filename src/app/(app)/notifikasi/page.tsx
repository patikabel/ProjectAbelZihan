"use client";

import { Fragment, useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Pagination,
  SearchInput,
  Select,
  TableWrap,
  Td,
  Th,
  cn,
} from "@/components/ui";
import { Modal } from "@/components/modal";
import {
  IconRefresh,
  IconWarning,
  IconCheck,
  IconChevronDown,
  IconClock,
  IconMessage,
} from "@/components/icons";
import { DAFTAR_LOG } from "@/lib/mock";
import type { LogNotifikasi, StatusKirim } from "@/lib/mock";
import { samarkanNomor, waktuLog } from "@/lib/format";

const PER_PAGE = 8;

const STATUS_LABEL: Record<StatusKirim, string> = {
  sukses: "Sukses",
  gagal: "Gagal",
  dilewati: "Dilewati",
  pending: "Menunggu",
};

function statusTone(s: StatusKirim) {
  if (s === "sukses") return "success" as const;
  if (s === "gagal") return "danger" as const;
  if (s === "dilewati") return "neutral" as const;
  return "warning" as const;
}

function bisaKirimUlang(l: LogNotifikasi) {
  if (l.tagihanLunas) return false;
  if (l.status !== "gagal" && l.status !== "dilewati") return false;
  if (l.kirimUlangHariIni >= 3) return false;
  return true;
}

export default function NotifikasiPage() {
  const [data, setData] = useState<LogNotifikasi[]>(DAFTAR_LOG);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("semua");
  const [jenis, setJenis] = useState("semua");
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [detail, setDetail] = useState<LogNotifikasi | null>(null);
  const [pesan, setPesan] = useState("");

  const ringkasan = useMemo(
    () => ({
      gagal: data.filter((l) => l.status === "gagal").length,
      sukses: data.filter((l) => l.status === "sukses").length,
      dilewati: data.filter((l) => l.status === "dilewati").length,
      pending: data.filter((l) => l.status === "pending").length,
    }),
    [data],
  );

  const filtered = useMemo(
    () =>
      data.filter((l) => {
        if (q && !l.nama.toLowerCase().includes(q.toLowerCase())) return false;
        if (status !== "semua" && l.status !== status) return false;
        if (jenis !== "semua" && l.jenis !== jenis) return false;
        return true;
      }),
    [data, q, status, jenis],
  );

  const totalPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPage);
  const rows = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const selectable = rows.filter(bisaKirimUlang).map((l) => l.id);
  const semuaTerpilih = selectable.length > 0 && selectable.every((id) => selected.includes(id));

  function toggleAll() {
    if (semuaTerpilih) {
      setSelected((prev) => prev.filter((id) => !selectable.includes(id)));
    } else {
      setSelected((prev) => Array.from(new Set([...prev, ...selectable])));
    }
  }

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function kirimUlang(ids: string[]) {
    setData((prev) =>
      prev.map((l) =>
        ids.includes(l.id)
          ? {
              ...l,
              status: "sukses",
              kirimUlangHariIni: l.kirimUlangHariIni + 1,
              respons: '{"status": true, "id": ["104900"]}',
            }
          : l,
      ),
    );
    setSelected([]);
    setPesan(
      `${ids.length} pengingat dikirim ulang dan tercatat sebagai log baru berjenis manual.`,
    );
    window.setTimeout(() => setPesan(""), 4500);
  }

  return (
    <div className="space-y-5">
      {pesan && (
        <Alert tone="success" title="Kirim ulang tercatat">
          {pesan}
        </Alert>
      )}

      {/* Ringkasan status */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatusCount label="Gagal" value={ringkasan.gagal} tone="coral" icon={<IconWarning width={14} height={14} />} />
        <StatusCount label="Sukses" value={ringkasan.sukses} tone="sage" icon={<IconCheck width={14} height={14} />} />
        <StatusCount label="Dilewati" value={ringkasan.dilewati} tone="neutral" icon={<IconClock width={14} height={14} />} />
        <StatusCount label="Menunggu" value={ringkasan.pending} tone="amber" icon={<IconMessage width={14} height={14} />} />
      </div>

      {ringkasan.gagal > 0 && (
        <Alert tone="warning" title={`${ringkasan.gagal} pengingat gagal terkirim`}>
          Orang tua belum menerima pesan. Periksa alasan dari gateway, lalu kirim ulang.
        </Alert>
      )}

      <Card padded={false}>
        {/* Filter */}
        <div className="space-y-3 border-b border-line px-5 py-4">
          <div>
            <h2 className="text-[15px] font-bold text-ink">Log notifikasi</h2>
            <p className="mt-0.5 text-[12px] text-ink-faint">
              Bukti setiap percobaan pengiriman. Log tidak pernah dihapus.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto_auto]">
            <SearchInput
              value={q}
              onChange={(v) => {
                setQ(v);
                setPage(1);
              }}
              placeholder="Cari nama siswa…"
            />
            <Select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="sm:w-36"
            >
              <option value="semua">Semua status</option>
              <option value="gagal">Gagal</option>
              <option value="sukses">Sukses</option>
              <option value="dilewati">Dilewati</option>
            </Select>
            <Select
              value={jenis}
              onChange={(e) => {
                setJenis(e.target.value);
                setPage(1);
              }}
              className="sm:w-32"
            >
              <option value="semua">Semua jenis</option>
              <option value="H-3">H-3</option>
              <option value="H-1">H-1</option>
              <option value="H+3">H+3</option>
              <option value="H+7">H+7</option>
              <option value="manual">Manual</option>
            </Select>
            <Input type="date" defaultValue="2026-12-01" className="sm:w-40" />
          </div>
        </div>

        {/* Bulk bar */}
        {selected.length > 0 && (
          <div className="flex items-center justify-between gap-3 border-b border-blush-200 bg-blush-50 px-5 py-2.5">
            <p className="text-[12.5px] font-semibold text-blush-700">
              {selected.length} dipilih
            </p>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setSelected([])}>
                Bersihkan
              </Button>
              <Button size="sm" onClick={() => kirimUlang(selected)}>
                <IconRefresh width={14} height={14} />
                Kirim Ulang {selected.length} Terpilih
              </Button>
            </div>
          </div>
        )}

        {rows.length === 0 ? (
          <EmptyState
            title="Tidak ada notifikasi"
            description="Belum ada pengingat pada filter ini."
          />
        ) : (
          <>
            <TableWrap>
              <thead>
                <tr>
                  <Th className="w-10">
                    <input
                      type="checkbox"
                      checked={semuaTerpilih}
                      onChange={toggleAll}
                      aria-label="Pilih semua yang dapat dikirim ulang"
                      className="h-3.5 w-3.5 cursor-pointer accent-blush-500"
                    />
                  </Th>
                  <Th>Waktu</Th>
                  <Th>Siswa</Th>
                  <Th>Jenis</Th>
                  <Th>Nomor</Th>
                  <Th>Status</Th>
                  <Th align="right">Aksi</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const open = expanded === l.id;
                  const eligible = bisaKirimUlang(l);
                  return (
                    <Fragment key={l.id}>
                      <tr
                        className="cursor-pointer transition-colors hover:bg-blush-50/60"
                        onClick={() => setExpanded(open ? null : l.id)}
                      >
                        <Td>
                          <input
                            type="checkbox"
                            checked={selected.includes(l.id)}
                            disabled={!eligible}
                            onChange={() => toggle(l.id)}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Pilih ${l.nama}`}
                            className="h-3.5 w-3.5 cursor-pointer accent-blush-500 disabled:cursor-not-allowed disabled:opacity-30"
                          />
                        </Td>
                        <Td className="whitespace-nowrap text-[12px]">
                          {waktuLog(l.waktu)}
                        </Td>
                        <Td>
                          <p className="font-semibold text-ink">{l.nama}</p>
                          <p className="text-[11px] text-ink-faint">{l.kelas}</p>
                        </Td>
                        <Td>
                          <Badge tone="blush">{l.jenis}</Badge>
                        </Td>
                        <Td className="font-mono text-[12px]">
                          {samarkanNomor(l.nomor)}
                        </Td>
                        <Td>
                          <Badge tone={statusTone(l.status)} dot>
                            {STATUS_LABEL[l.status]}
                          </Badge>
                        </Td>
                        <Td align="right">
                          <div className="flex items-center justify-end gap-1">
                            {eligible ? (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  kirimUlang([l.id]);
                                }}
                              >
                                Kirim Ulang
                              </Button>
                            ) : (
                              <span className="text-[11px] text-ink-faint">
                                {l.tagihanLunas
                                  ? "Sudah lunas"
                                  : l.kirimUlangHariIni >= 3
                                    ? "Batas harian"
                                    : "—"}
                              </span>
                            )}
                            <span
                              className={cn(
                                "text-ink-faint transition-transform",
                                open && "rotate-180",
                              )}
                            >
                              <IconChevronDown width={14} height={14} />
                            </span>
                          </div>
                        </Td>
                      </tr>
                      {open && (
                        <tr className="bg-blush-50/40">
                          <Td />
                          <Td className="py-3">
                            <p className="text-[11px] font-bold uppercase tracking-wide text-ink-faint">
                              Respons gateway
                            </p>
                            <p className="mt-1 max-w-xl break-all font-mono text-[11.5px] leading-relaxed text-ink-soft">
                              {l.respons ?? "Tidak ada respons"}
                            </p>
                            <button
                              onClick={() => setDetail(l)}
                              className="mt-2 text-[11.5px] font-semibold text-blush-600 hover:underline"
                            >
                              Lihat detail lengkap
                            </button>
                          </Td>
                          <Td className="text-[11.5px] text-ink-faint">
                            Kirim ulang hari ini: {l.kirimUlangHariIni}/3
                          </Td>
                          <Td />
                          <Td />
                          <Td />
                          <Td />
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </TableWrap>
            <div className="border-t border-line">
              <Pagination
                page={safePage}
                totalPage={totalPage}
                total={filtered.length}
                perPage={PER_PAGE}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </Card>

      <div className="flex flex-wrap items-center gap-2 px-1 text-[11.5px] text-ink-faint">
        <Badge tone="blush">Aturan</Badge>
        Kirim ulang hanya untuk log gagal, maksimal 3 kali per tagihan per hari. Nomor
        tujuan selalu ditampilkan tersamarkan.
      </div>

      {/* Detail modal */}
      <Modal
        open={!!detail}
        onClose={() => setDetail(null)}
        title="Detail notifikasi"
        description={detail ? `${detail.nama} · ${detail.kelas}` : undefined}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDetail(null)}>
              Tutup
            </Button>
            {detail && bisaKirimUlang(detail) && (
              <Button
                onClick={() => {
                  kirimUlang([detail.id]);
                  setDetail(null);
                }}
              >
                <IconRefresh width={15} height={15} />
                Kirim Ulang
              </Button>
            )}
          </>
        }
      >
        {detail && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <DetailRow label="Waktu" value={waktuLog(detail.waktu) + " WIB"} />
              <DetailRow label="Jenis" value={detail.jenis} />
              <DetailRow label="Nomor tujuan" value={samarkanNomor(detail.nomor)} />
              <DetailRow label="Status" value={STATUS_LABEL[detail.status]} />
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-ink-faint">
                Isi pesan
              </p>
              <div className="mt-1.5 rounded-xl border border-line bg-blush-50/50 px-4 py-3">
                <p className="whitespace-pre-line text-[12.5px] leading-relaxed text-ink-soft">
                  {`Assalamualaikum Bapak/Ibu,

Kami informasikan SPP ${detail.nama} kelas ${detail.kelas} untuk bulan Desember 2026 sebesar Rp150.000 akan jatuh tempo pada 10 Desember 2026.

Pembayaran dapat dilakukan tunai ke bendahara atau transfer ke rekening sekolah.

Jika sudah membayar, mohon abaikan pesan ini.

Terima kasih.
SD Negeri 1 Harapan Bunda`}
                </p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-ink-faint">
                Respons gateway
              </p>
              <pre className="mt-1.5 overflow-x-auto rounded-xl border border-line bg-ink px-4 py-3 font-mono text-[11.5px] leading-relaxed text-blush-100">
{detail.respons ?? "Tidak ada respons"}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function StatusCount({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: number;
  tone: "coral" | "sage" | "neutral" | "amber";
  icon: React.ReactNode;
}) {
  const map = {
    coral: "bg-coral-soft text-coral",
    sage: "bg-sage-soft text-sage",
    neutral: "bg-blush-100 text-ink-soft",
    amber: "bg-amber-soft text-amber",
  } as const;
  return (
    <Card className="flex items-center gap-3 py-3.5">
      <span className={cn("flex h-8 w-8 items-center justify-center rounded-xl", map[tone])}>
        {icon}
      </span>
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-faint">
          {label}
        </p>
        <p className="text-[17px] font-extrabold leading-none text-ink">{value}</p>
      </div>
    </Card>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-white px-3.5 py-2.5">
      <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-faint">
        {label}
      </p>
      <p className="mt-0.5 text-[13px] font-semibold text-ink">{value}</p>
    </div>
  );
}
