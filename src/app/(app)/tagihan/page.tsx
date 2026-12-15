"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  Pagination,
  SearchInput,
  Select,
  TableWrap,
  Td,
  Textarea,
  Th,
  cn,
} from "@/components/ui";
import { Modal } from "@/components/modal";
import {
  IconPlus,
  IconSparkle,
  IconCheck,
  IconWarning,
  IconRefresh,
} from "@/components/icons";
import { DAFTAR_TAGIHAN, DAFTAR_KELAS } from "@/lib/mock";
import type { StatusTagihan, Tagihan } from "@/lib/mock";
import { rupiah, tanggalPendek, NAMA_BULAN } from "@/lib/format";

const PER_PAGE = 8;

const STATUS_LABEL: Record<StatusTagihan, string> = {
  belum_bayar: "Belum bayar",
  lunas: "Lunas",
  dibatalkan: "Dibatalkan",
};

const FILTERS: { key: string; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "belum_bayar", label: "Belum bayar" },
  { key: "lunas", label: "Lunas" },
  { key: "dibatalkan", label: "Dibatalkan" },
];

export default function TagihanPage() {
  const [data, setData] = useState<Tagihan[]>(DAFTAR_TAGIHAN);
  const [q, setQ] = useState("");
  const [kelas, setKelas] = useState("semua");
  const [status, setStatus] = useState("semua");
  const [page, setPage] = useState(1);

  const [lunasTarget, setLunasTarget] = useState<Tagihan | null>(null);
  const [tanggalBayar, setTanggalBayar] = useState("2026-12-14");
  const [metode, setMetode] = useState<"tunai" | "transfer">("tunai");

  const [batalTarget, setBatalTarget] = useState<Tagihan | null>(null);
  const [alasan, setAlasan] = useState("");

  const [batalLunasTarget, setBatalLunasTarget] = useState<Tagihan | null>(null);

  const filtered = useMemo(
    () =>
      data.filter((t) => {
        if (q && !t.nama.toLowerCase().includes(q.toLowerCase())) return false;
        if (kelas !== "semua" && t.kelas !== kelas) return false;
        if (status !== "semua" && t.status !== status) return false;
        return true;
      }),
    [data, q, kelas, status],
  );

  const totalPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPage);
  const rows = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const totalNominal = filtered.reduce((s, t) => s + t.nominal, 0);

  function applyLunas() {
    if (!lunasTarget) return;
    setData((prev) =>
      prev.map((t) =>
        t.id === lunasTarget.id
          ? { ...t, status: "lunas", metode, dibayarPada: tanggalBayar, alasanBatal: undefined }
          : t,
      ),
    );
    setLunasTarget(null);
  }

  function applyBatal() {
    if (!batalTarget || !alasan.trim()) return;
    setData((prev) =>
      prev.map((t) =>
        t.id === batalTarget.id
          ? { ...t, status: "dibatalkan", alasanBatal: alasan.trim() }
          : t,
      ),
    );
    setBatalTarget(null);
    setAlasan("");
  }

  function applyBatalLunas() {
    if (!batalLunasTarget) return;
    setData((prev) =>
      prev.map((t) =>
        t.id === batalLunasTarget.id
          ? { ...t, status: "belum_bayar", metode: undefined, dibayarPada: undefined }
          : t,
      ),
    );
    setBatalLunasTarget(null);
  }

  return (
    <div className="space-y-5">
      {/* Toolbar utama */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-extrabold tracking-tight text-ink">
            Tagihan SPP
          </h2>
          <p className="mt-0.5 text-[12.5px] text-ink-faint">
            Buat tagihan massal per kelas, lunasi, atau batalkan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setLunasTarget(null);
            }}
            disabled
            title="Buat satu tagihan manual untuk satu siswa"
          >
            <IconPlus width={14} height={14} />
            Buat Manual
          </Button>
          <Link href="/tagihan/generate">
            <Button size="sm">
              <IconSparkle width={14} height={14} />
              Generate Massal
            </Button>
          </Link>
        </div>
      </div>

      <Card padded={false}>
        {/* Filter */}
        <div className="space-y-3 border-b border-line px-5 py-4">
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <SearchInput
              value={q}
              onChange={(v) => {
                setQ(v);
                setPage(1);
              }}
              placeholder="Cari nama siswa…"
            />
            <Select
              value={kelas}
              onChange={(e) => {
                setKelas(e.target.value);
                setPage(1);
              }}
              className="sm:w-40"
            >
              <option value="semua">Semua kelas</option>
              {DAFTAR_KELAS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </Select>
            <Select value="12" disabled className="sm:w-36">
              <option value="12">Desember</option>
            </Select>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => {
                  setStatus(f.key);
                  setPage(1);
                }}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12px] font-semibold transition-all",
                  status === f.key
                    ? "bg-blush-500 text-white shadow-soft"
                    : "bg-blush-50 text-ink-soft hover:bg-blush-100",
                )}
              >
                {f.label}
                <span className="ml-1.5 opacity-70">
                  {f.key === "semua"
                    ? data.length
                    : data.filter((t) => t.status === f.key).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            title="Tidak ada tagihan yang cocok"
            description="Coba ubah filter status atau kata kunci pencarian."
          />
        ) : (
          <>
            <TableWrap>
              <thead>
                <tr>
                  <Th>Siswa</Th>
                  <Th>Kelas</Th>
                  <Th>Periode</Th>
                  <Th align="right">Nominal</Th>
                  <Th align="right">Jatuh tempo</Th>
                  <Th>Status</Th>
                  <Th align="right">Aksi</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.id} className="transition-colors hover:bg-blush-50/60">
                    <Td className="font-semibold text-ink">{t.nama}</Td>
                    <Td>
                      <Badge tone="neutral">{t.kelas}</Badge>
                    </Td>
                    <Td className="whitespace-nowrap text-[12px]">
                      {NAMA_BULAN[t.bulan - 1]} {t.tahun}
                    </Td>
                    <Td align="right" className="font-semibold text-ink">
                      {rupiah(t.nominal)}
                    </Td>
                    <Td align="right" className="text-[12px]">
                      {tanggalPendek(t.jatuhTempo)}
                    </Td>
                    <Td>
                      <StatusBadge status={t.status} />
                    </Td>
                    <Td align="right">
                      <div className="flex items-center justify-end gap-1">
                        {t.status === "belum_bayar" && (
                          <>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setLunasTarget(t);
                                setMetode("tunai");
                                setTanggalBayar("2026-12-14");
                              }}
                            >
                              Tandai Lunas
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-coral hover:bg-coral-soft hover:text-coral"
                              onClick={() => {
                                setBatalTarget(t);
                                setAlasan("");
                              }}
                            >
                              Batalkan
                            </Button>
                          </>
                        )}
                        {t.status === "lunas" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setBatalLunasTarget(t)}
                          >
                            Batalkan Lunas
                          </Button>
                        )}
                        {t.status === "dibatalkan" && (
                          <span className="text-[11.5px] text-ink-faint">—</span>
                        )}
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </TableWrap>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
              <p className="text-[12px] text-ink-faint">
                Total ditampilkan:{" "}
                <span className="text-[13px] font-bold text-ink">{rupiah(totalNominal)}</span>
              </p>
              <p className="text-[11.5px] text-ink-faint">
                Mengikuti filter yang aktif
              </p>
            </div>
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
        Nominal dan jatuh tempo terkunci setelah pengingat pertama terkirim. Untuk
        mengoreksi, batalkan tagihan lalu buat ulang.
      </div>

      {/* Modal tandai lunas */}
      <Modal
        open={!!lunasTarget}
        onClose={() => setLunasTarget(null)}
        title="Tandai Lunas"
        description={
          lunasTarget
            ? `${lunasTarget.nama} · ${lunasTarget.kelas} · ${NAMA_BULAN[lunasTarget.bulan - 1]} ${lunasTarget.tahun}`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setLunasTarget(null)}>
              Batal
            </Button>
            <Button onClick={applyLunas}>
              <IconCheck width={15} height={15} />
              Tandai Lunas
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-blush-50 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-blush-600">
              Nominal tagihan
            </p>
            <p className="mt-0.5 text-[20px] font-extrabold tracking-tight text-ink">
              {lunasTarget ? rupiah(lunasTarget.nominal) : "—"}
            </p>
          </div>
          <Field label="Tanggal pembayaran" required>
            <Input
              type="date"
              value={tanggalBayar}
              max="2026-12-14"
              onChange={(e) => setTanggalBayar(e.target.value)}
            />
          </Field>
          <Field label="Metode pembayaran" required>
            <div className="grid grid-cols-2 gap-2">
              {(["tunai", "transfer"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetode(m)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold capitalize transition-all",
                    metode === m
                      ? "border-blush-400 bg-blush-50 text-blush-700 shadow-[inset_0_0_0_1px_rgba(182,87,116,0.2)]"
                      : "border-line-strong bg-white text-ink-soft hover:border-blush-300",
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </Field>
        </div>
      </Modal>

      {/* Modal batalkan tagihan */}
      <Modal
        open={!!batalTarget}
        onClose={() => setBatalTarget(null)}
        title="Batalkan Tagihan"
        description={
          batalTarget
            ? `${batalTarget.nama} · ${batalTarget.kelas} · ${NAMA_BULAN[batalTarget.bulan - 1]} ${batalTarget.tahun}`
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setBatalTarget(null)}>
              Batal
            </Button>
            <Button variant="danger" disabled={!alasan.trim()} onClick={applyBatal}>
              Batalkan Tagihan
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Alasan pembatalan" required>
            <Textarea
              rows={3}
              value={alasan}
              onChange={(e) => setAlasan(e.target.value)}
              placeholder="Contoh: siswa pindah sekolah"
              maxLength={255}
            />
          </Field>
          <div className="rounded-xl border border-amber/25 bg-amber-soft px-4 py-3">
            <div className="flex gap-2.5">
              <span className="mt-0.5 shrink-0 text-amber">
                <IconWarning width={15} height={15} />
              </span>
              <p className="text-[11.5px] leading-relaxed text-ink-soft">
                Tagihan ini tidak akan diingatkan lagi dan keluar dari hitungan tunggakan.
                Bila masih perlu ditagih, buat tagihan baru.
              </p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Modal batalkan pelunasan */}
      <Modal
        open={!!batalLunasTarget}
        onClose={() => setBatalLunasTarget(null)}
        title="Batalkan Pelunasan"
        description={
          batalLunasTarget
            ? `${batalLunasTarget.nama} · ${batalLunasTarget.kelas}`
            : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setBatalLunasTarget(null)}>
              Batal
            </Button>
            <Button variant="danger" onClick={applyBatalLunas}>
              <IconRefresh width={14} height={14} />
              Kembalikan ke Belum Bayar
            </Button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">
          Status tagihan akan kembali menjadi <span className="font-semibold text-ink">belum bayar</span>{" "}
          dan tagihan ini akan masuk kembali sebagai kandidat pengingat. Pembatalan
          tercatat di jejak audit beserta pelakunya.
        </p>
      </Modal>
    </div>
  );
}

function StatusBadge({ status }: { status: StatusTagihan }) {
  if (status === "lunas")
    return (
      <Badge tone="success" dot>
        {STATUS_LABEL[status]}
      </Badge>
    );
  if (status === "dibatalkan")
    return (
      <Badge tone="neutral" dot>
        {STATUS_LABEL[status]}
      </Badge>
    );
  return (
    <Badge tone="warning" dot>
      {STATUS_LABEL[status]}
    </Badge>
  );
}
