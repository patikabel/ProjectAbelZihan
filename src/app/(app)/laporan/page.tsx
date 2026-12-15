"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  SectionHeader,
  Select,
  TableWrap,
  Td,
  Th,
  cn,
} from "@/components/ui";
import {
  IconDownload,
  IconFile,
  IconChart,
  IconWarning,
} from "@/components/icons";
import { REKAP_KELAS, RINGKASAN_NOTIFIKASI, SEKOLAH } from "@/lib/mock";
import { rupiah, persen, NAMA_BULAN } from "@/lib/format";

export default function LaporanPage() {
  const [bulan, setBulan] = useState("12");
  const [tahun, setTahun] = useState("2026");
  const [mengunduh, setMengunduh] = useState<"excel" | "pdf" | null>(null);

  const kosong = bulan !== "12";

  const total = useMemo(
    () =>
      REKAP_KELAS.reduce(
        (a, k) => ({
          jumlahSiswa: a.jumlahSiswa + k.jumlahSiswa,
          jumlahTagihan: a.jumlahTagihan + k.jumlahTagihan,
          nominalTertagih: a.nominalTertagih + k.nominalTertagih,
          nominalDibayar: a.nominalDibayar + k.nominalDibayar,
          nominalTunggakan: a.nominalTunggakan + k.nominalTunggakan,
          nominalDibatalkan: a.nominalDibatalkan + k.nominalDibatalkan,
        }),
        {
          jumlahSiswa: 0,
          jumlahTagihan: 0,
          nominalTertagih: 0,
          nominalDibayar: 0,
          nominalTunggakan: 0,
          nominalDibatalkan: 0,
        },
      ),
    [],
  );

  const pembagi = total.nominalTertagih - total.nominalDibatalkan;
  const ketercapaian = pembagi > 0 ? (total.nominalDibayar / pembagi) * 100 : null;

  function unduh(format: "excel" | "pdf") {
    setMengunduh(format);
    window.setTimeout(() => setMengunduh(null), 900);
  }

  return (
    <div className="space-y-5">
      {/* Header periode */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-extrabold tracking-tight text-ink">
            Laporan {NAMA_BULAN[Number(bulan) - 1]} {tahun}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-ink-faint">
            Rekap per kelas berdasarkan kelas saat tagihan dibuat.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={bulan} onChange={(e) => setBulan(e.target.value)} className="h-10 w-36 text-[12.5px]">
            {NAMA_BULAN.map((b, i) => (
              <option key={b} value={String(i + 1)}>
                {b}
              </option>
            ))}
          </Select>
          <Select value={tahun} onChange={(e) => setTahun(e.target.value)} className="h-10 w-24 text-[12.5px]">
            <option value="2026">2026</option>
            <option value="2027">2027</option>
          </Select>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => unduh("excel")}
            disabled={mengunduh !== null}
          >
            {mengunduh === "excel" ? (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-blush-300 border-t-blush-600" />
            ) : (
              <IconFile width={14} height={14} />
            )}
            Excel
          </Button>
          <Button size="sm" onClick={() => unduh("pdf")} disabled={mengunduh !== null}>
            {mengunduh === "pdf" ? (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <IconDownload width={14} height={14} />
            )}
            PDF
          </Button>
        </div>
      </div>

      {/* Periode kosong */}
      {kosong ? (
        <Card>
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber">
              <IconWarning width={22} height={22} />
            </span>
            <div>
              <p className="text-[15px] font-bold text-ink">
                Belum ada tagihan untuk {NAMA_BULAN[Number(bulan) - 1]} {tahun}
              </p>
              <p className="mt-1 max-w-sm text-[12.5px] leading-relaxed text-ink-faint">
                Laporan tetap dapat diunduh; seluruh nilai akan 0. Ini berbeda dari
                &ldquo;semua tagihan sudah lunas&rdquo;.
              </p>
            </div>
            <div className="mt-1 flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => unduh("excel")}>
                <IconFile width={14} height={14} />
                Unduh Excel
              </Button>
              <Button variant="secondary" size="sm" onClick={() => unduh("pdf")}>
                <IconDownload width={14} height={14} />
                Unduh PDF
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <>
          {/* Ringkasan periode */}
          <Card>
            <SectionHeader
              title="Ringkasan periode"
              description={`${SEKOLAH.nama} · tahun ajaran ${SEKOLAH.tahunAjaran}`}
              action={
                <Badge tone={ketercapaian && ketercapaian >= 90 ? "success" : "blush"}>
                  <IconChart width={11} height={11} />
                  Ketercapaian {ketercapaian === null ? "—" : persen(ketercapaian) + "%"}
                </Badge>
              }
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Metric label="Jumlah siswa" value={String(total.jumlahSiswa)} />
              <Metric label="Jumlah tagihan" value={String(total.jumlahTagihan)} />
              <Metric label="Nominal tertagih" value={rupiah(total.nominalTertagih)} />
              <Metric label="Sudah dibayar" value={rupiah(total.nominalDibayar)} tone="sage" />
              <Metric label="Tunggakan" value={rupiah(total.nominalTunggakan)} tone="amber" />
              <Metric
                label="Dibatalkan"
                value={rupiah(total.nominalDibatalkan)}
                note={`${total.nominalDibatalkan > 0 ? "tidak dihitung tunggakan" : "tidak ada"}`}
              />
            </div>
          </Card>

          {/* Rekap per kelas */}
          <Card padded={false}>
            <div className="px-5 pt-5">
              <SectionHeader
                title="Rekap per kelas"
                description="Memakai kelas yang tersimpan pada tagihan, bukan kelas siswa saat ini."
              />
            </div>
            <div className="mt-3">
              <TableWrap>
                <thead>
                  <tr>
                    <Th>Kelas</Th>
                    <Th align="right">Siswa</Th>
                    <Th align="right">Tagihan</Th>
                    <Th align="right">Tertagih</Th>
                    <Th align="right">Dibayar</Th>
                    <Th align="right">Tunggakan</Th>
                    <Th align="right">Ketercapaian</Th>
                  </tr>
                </thead>
                <tbody>
                  {REKAP_KELAS.map((k) => {
                    const pembagiKelas = k.nominalTertagih - k.nominalDibatalkan;
                    const capaiKelas =
                      pembagiKelas > 0 ? (k.nominalDibayar / pembagiKelas) * 100 : null;
                    return (
                      <tr key={k.kelas} className="transition-colors hover:bg-blush-50/60">
                        <Td className="font-semibold text-ink">{k.kelas}</Td>
                        <Td align="right">{k.jumlahSiswa}</Td>
                        <Td align="right">{k.jumlahTagihan}</Td>
                        <Td align="right">{rupiah(k.nominalTertagih)}</Td>
                        <Td align="right">{rupiah(k.nominalDibayar)}</Td>
                        <Td align="right" className={cn(k.nominalTunggakan > 0 && "text-amber")}>
                          {rupiah(k.nominalTunggakan)}
                        </Td>
                        <Td align="right">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-bold",
                              capaiKelas === null
                                ? "bg-blush-100 text-ink-faint"
                                : capaiKelas >= 100
                                  ? "bg-sage-soft text-sage"
                                  : capaiKelas >= 70
                                    ? "bg-blush-100 text-blush-700"
                                    : "bg-amber-soft text-amber",
                            )}
                          >
                            {capaiKelas === null ? "—" : persen(capaiKelas) + "%"}
                          </span>
                        </Td>
                      </tr>
                    );
                  })}
                  <tr className="bg-blush-50/60">
                    <Td className="font-extrabold text-ink">Total</Td>
                    <Td align="right" className="font-bold text-ink">{total.jumlahSiswa}</Td>
                    <Td align="right" className="font-bold text-ink">{total.jumlahTagihan}</Td>
                    <Td align="right" className="font-bold text-ink">{rupiah(total.nominalTertagih)}</Td>
                    <Td align="right" className="font-bold text-ink">{rupiah(total.nominalDibayar)}</Td>
                    <Td align="right" className="font-bold text-ink">{rupiah(total.nominalTunggakan)}</Td>
                    <Td align="right" className="font-bold text-ink">
                      {ketercapaian === null ? "—" : persen(ketercapaian) + "%"}
                    </Td>
                  </tr>
                </tbody>
              </TableWrap>
            </div>
          </Card>

          {/* Ringkasan notifikasi */}
          <Card padded={false}>
            <div className="px-5 pt-5">
              <SectionHeader
                title="Ringkasan notifikasi"
                description="Agar terlihat apakah tunggakan terjadi karena kurang penagihan."
              />
            </div>
            <div className="mt-3">
              <TableWrap>
                <thead>
                  <tr>
                    <Th>Jenis</Th>
                    <Th align="right">Sukses</Th>
                    <Th align="right">Gagal</Th>
                    <Th align="right">Belum terkirim</Th>
                    <Th align="right">Total</Th>
                  </tr>
                </thead>
                <tbody>
                  {RINGKASAN_NOTIFIKASI.map((n) => {
                    const jml = n.sukses + n.gagal + n.belumTerkirim;
                    return (
                      <tr key={n.jenis} className="transition-colors hover:bg-blush-50/60">
                        <Td>
                          <Badge tone="blush">{n.jenis}</Badge>
                        </Td>
                        <Td align="right" className="font-semibold text-sage">{n.sukses}</Td>
                        <Td align="right" className={cn(n.gagal > 0 && "font-semibold text-coral")}>
                          {n.gagal}
                        </Td>
                        <Td align="right" className={cn(n.belumTerkirim > 0 && "text-amber")}>
                          {n.belumTerkirim}
                        </Td>
                        <Td align="right" className="font-semibold text-ink">{jml}</Td>
                      </tr>
                    );
                  })}
                </tbody>
              </TableWrap>
            </div>
            <div className="border-t border-line px-5 py-3">
              <p className="text-[11.5px] leading-relaxed text-ink-faint">
                Laporan mengikuti data tagihan, bukan mutasi bank. Koreksi pembayaran di
                luar sistem tidak tercermin di sini.
              </p>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

function Metric({
  label,
  value,
  note,
  tone,
}: {
  label: string;
  value: string;
  note?: string;
  tone?: "sage" | "amber";
}) {
  return (
    <div className="rounded-xl border border-line bg-blush-50/40 px-4 py-3">
      <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-faint">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 text-[17px] font-extrabold leading-none tracking-tight",
          tone === "sage" ? "text-sage" : tone === "amber" ? "text-amber" : "text-ink",
        )}
      >
        {value}
      </p>
      {note && <p className="mt-1 text-[10.5px] text-ink-faint">{note}</p>}
    </div>
  );
}
