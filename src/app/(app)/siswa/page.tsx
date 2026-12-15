"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Alert,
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
  Th,
  cn,
} from "@/components/ui";
import { Modal } from "@/components/modal";
import {
  IconPlus,
  IconUpload,
  IconWarning,
  IconUsers,
  IconPhone,
  IconCheck,
} from "@/components/icons";
import { DAFTAR_SISWA, DAFTAR_KELAS, NOMOR_BERBAGI } from "@/lib/mock";
import type { Siswa } from "@/lib/mock";
import { samarkanNomor, normalisasiNomor } from "@/lib/format";

const PER_PAGE = 8;

export default function SiswaPage() {
  const [data, setData] = useState<Siswa[]>(DAFTAR_SISWA);
  const [q, setQ] = useState("");
  const [kelas, setKelas] = useState("semua");
  const [status, setStatus] = useState("semua");
  const [page, setPage] = useState(1);

  const [target, setTarget] = useState<Siswa | null>(null);

  const [editTarget, setEditTarget] = useState<Siswa | null>(null);
  const [editNama, setEditNama] = useState("");
  const [editKelas, setEditKelas] = useState("");
  const [editNomor, setEditNomor] = useState("");

  const nomorTidakValid = data.filter((s) => s.aktif && !s.nomorValid).length;
  const nomorBerbagi = data.filter((s) => (NOMOR_BERBAGI[s.nomor] ?? 0) > 1).length;

  const filtered = useMemo(() => {
    return data.filter((s) => {
      if (q && !s.nama.toLowerCase().includes(q.toLowerCase())) return false;
      if (kelas !== "semua" && s.kelas !== kelas) return false;
      if (status === "aktif" && !s.aktif) return false;
      if (status === "nonaktif" && s.aktif) return false;
      return true;
    });
  }, [data, q, kelas, status]);

  const totalPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPage);
  const rows = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  function bukaEdit(siswa: Siswa) {
    setEditTarget(siswa);
    setEditNama(siswa.nama);
    setEditKelas(siswa.kelas);
    setEditNomor(siswa.nomor);
  }

  function simpanEdit() {
    if (!editTarget || !editNama.trim()) return;
    const hasil = normalisasiNomor(editNomor);
    setData((prev) =>
      prev.map((s) =>
        s.id === editTarget.id
          ? {
              ...s,
              nama: editNama.trim(),
              kelas: editKelas,
              nomor: hasil ?? editNomor.trim(),
              nomorValid: hasil !== null,
            }
          : s,
      ),
    );
    setEditTarget(null);
  }

  function nonaktifkan() {
    if (!target) return;
    setData((prev) =>
      prev.map((s) => (s.id === target.id ? { ...s, aktif: false } : s)),
    );
    setTarget(null);
  }

  return (
    <div className="space-y-5">
      {/* Ringkasan kecil */}
      <div className="grid gap-3 sm:grid-cols-3">
        <MiniInfo
          icon={<IconUsers width={15} height={15} />}
          label="Siswa aktif"
          value={String(data.filter((s) => s.aktif).length)}
          tone="blush"
        />
        <MiniInfo
          icon={<IconWarning width={15} height={15} />}
          label="Nomor belum valid"
          value={String(nomorTidakValid)}
          tone={nomorTidakValid > 0 ? "amber" : "sage"}
          note={nomorTidakValid > 0 ? "Tidak akan menerima pengingat" : "Semua nomor valid"}
        />
        <MiniInfo
          icon={<IconPhone width={15} height={15} />}
          label="Nomor dipakai bersama"
          value={String(nomorBerbagi)}
          tone="sky"
          note="Satu nomor untuk beberapa siswa"
        />
      </div>

      {nomorTidakValid > 0 && (
        <Alert tone="warning" title={`${nomorTidakValid} siswa belum punya nomor WhatsApp valid`}>
          Mereka tetap punya tagihan, tetapi tidak akan pernah dikirimi pengingat sampai
          nomornya diperbaiki.
        </Alert>
      )}

      <Card padded={false}>
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold text-ink">Daftar siswa</h2>
              <p className="mt-0.5 text-[12px] text-ink-faint">
                Data siswa dan nomor WhatsApp orang tua.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/siswa/impor">
                <Button variant="secondary" size="sm">
                  <IconUpload width={14} height={14} />
                  Impor Excel
                </Button>
              </Link>
              <Link href="/siswa/baru">
                <Button size="sm">
                  <IconPlus width={14} height={14} />
                  Tambah Siswa
                </Button>
              </Link>
            </div>
          </div>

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
            <Select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="sm:w-40"
            >
              <option value="semua">Semua status</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </Select>
          </div>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            title="Tidak ada siswa yang cocok"
            description="Coba ubah kata kunci atau filter kelas."
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQ("");
                  setKelas("semua");
                  setStatus("semua");
                }}
              >
                Atur ulang filter
              </Button>
            }
          />
        ) : (
          <>
            <TableWrap>
              <thead>
                <tr>
                  <Th>Nama siswa</Th>
                  <Th>Kelas</Th>
                  <Th>Nomor WhatsApp orang tua</Th>
                  <Th>Status</Th>
                  <Th align="right">Aksi</Th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => {
                  const berbagi = (NOMOR_BERBAGI[s.nomor] ?? 0) > 1;
                  return (
                    <tr
                      key={s.id}
                      className={cn(
                        "transition-colors hover:bg-blush-50/60",
                        !s.aktif && "opacity-60",
                      )}
                    >
                      <Td className="font-semibold text-ink">{s.nama}</Td>
                      <Td>
                        <Badge tone="neutral">{s.kelas}</Badge>
                      </Td>
                      <Td>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[12.5px]">
                            {samarkanNomor(s.nomor)}
                          </span>
                          {!s.nomorValid && (
                            <Badge tone="warning">
                              <IconWarning width={11} height={11} />
                              Belum valid
                            </Badge>
                          )}
                          {berbagi && s.nomorValid && (
                            <Badge tone="info">
                              <IconPhone width={11} height={11} />
                              Dipakai {NOMOR_BERBAGI[s.nomor]} siswa
                            </Badge>
                          )}
                        </div>
                      </Td>
                      <Td>
                        {s.aktif ? (
                          <Badge tone="success" dot>
                            Aktif
                          </Badge>
                        ) : (
                          <Badge tone="neutral" dot>
                            Nonaktif
                          </Badge>
                        )}
                      </Td>
                      <Td align="right">
                        <div className="flex items-center justify-end gap-1">
                          <Button size="sm" variant="ghost" onClick={() => bukaEdit(s)}>
                            Ubah
                          </Button>
                          {s.aktif && (
                            <Button size="sm" variant="ghost" onClick={() => setTarget(s)}>
                              Nonaktifkan
                            </Button>
                          )}
                        </div>
                      </Td>
                    </tr>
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

      <p className="px-1 text-[11.5px] leading-relaxed text-ink-faint">
        Siswa tidak pernah dihapus permanen. Siswa yang lulus atau mutasi dinonaktifkan
        agar tagihan dan log notifikasinya tetap utuh sebagai bukti audit.
      </p>

      {/* Modal ubah siswa */}
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Ubah data siswa"
        description={editTarget ? `Mengubah data ${editTarget.nama}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditTarget(null)}>
              Batal
            </Button>
            <Button disabled={!editNama.trim()} onClick={simpanEdit}>
              <IconCheck width={15} height={15} />
              Simpan Perubahan
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Nama lengkap" required>
            <Input
              value={editNama}
              onChange={(e) => setEditNama(e.target.value)}
              placeholder="Contoh: Ahmad Fauzi"
            />
          </Field>

          <Field label="Kelas" required>
            <Select value={editKelas} onChange={(e) => setEditKelas(e.target.value)}>
              {DAFTAR_KELAS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Nomor WhatsApp orang tua"
            required
            hint="Boleh ditulis 08xx, +62xxx, atau 62xxx. Sistem menormalkan sendiri."
          >
            <Input
              value={editNomor}
              onChange={(e) => setEditNomor(e.target.value)}
              placeholder="08123456789"
              inputMode="tel"
            />
          </Field>

          {editNomor.trim() !== "" && (
            <div
              className={cn(
                "rounded-xl border px-4 py-3",
                normalisasiNomor(editNomor)
                  ? "border-sage/25 bg-sage-soft"
                  : "border-amber/25 bg-amber-soft",
              )}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={cn(
                    "mt-0.5 shrink-0",
                    normalisasiNomor(editNomor) ? "text-sage" : "text-amber",
                  )}
                >
                  {normalisasiNomor(editNomor) ? (
                    <IconCheck width={16} height={16} />
                  ) : (
                    <IconWarning width={16} height={16} />
                  )}
                </span>
                <div className="min-w-0">
                  {normalisasiNomor(editNomor) ? (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-sage">
                        Nomor setelah normalisasi
                      </p>
                      <p className="mt-0.5 font-mono text-[14px] font-bold text-ink">
                        {normalisasiNomor(editNomor)}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber">
                        Nomor belum valid
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
                        Siswa ini tidak akan dikirimi pengingat sampai nomornya
                        diperbaiki.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          <p className="text-[11.5px] leading-relaxed text-ink-faint">
            Perubahan nomor berlaku untuk pengingat berikutnya. Pesan yang sudah terkirim
            tetap tercatat dengan nomor lama di log.
          </p>
        </div>
      </Modal>

      {/* Modal nonaktifkan */}
      <Modal
        open={!!target}
        onClose={() => setTarget(null)}
        title="Nonaktifkan siswa"
        description={
          target ? `${target.nama} · ${target.kelas}` : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setTarget(null)}>
              Batal
            </Button>
            <Button variant="danger" onClick={nonaktifkan}>
              Nonaktifkan
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          <p className="text-[13px] leading-relaxed text-ink-soft">
            Siswa tidak akan dibuatkan tagihan baru dan tidak akan dikirimi pengingat
            lagi.
          </p>
          <div className="rounded-xl bg-blush-50 px-4 py-3">
            <p className="text-[11.5px] leading-relaxed text-ink-soft">
              <span className="font-bold text-ink">Tagihan dan log tetap tersimpan.</span>{" "}
              Bila tagihan yang masih belum dibayar perlu dihentikan, batalkan tagihannya
              secara terpisah di halaman Tagihan.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function MiniInfo({
  icon,
  label,
  value,
  note,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note?: string;
  tone: "blush" | "amber" | "sage" | "sky";
}) {
  const map = {
    blush: "bg-blush-100 text-blush-600",
    amber: "bg-amber-soft text-amber",
    sage: "bg-sage-soft text-sage",
    sky: "bg-sky-soft text-sky",
  } as const;
  return (
    <Card className="flex items-center gap-3 py-3.5">
      <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", map[tone])}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wide text-ink-faint">
          {label}
        </p>
        <p className="text-[16px] font-extrabold leading-tight text-ink">{value}</p>
        {note && <p className="truncate text-[11px] text-ink-faint">{note}</p>}
      </div>
    </Card>
  );
}
