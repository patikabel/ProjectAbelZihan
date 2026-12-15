"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Alert, Badge, Button, Card, TableWrap, Td, Th, cn } from "@/components/ui";
import {
  IconArrowLeft,
  IconUpload,
  IconFile,
  IconDownload,
  IconCheck,
  IconWarning,
} from "@/components/icons";

const HASIL_GAGAL = [
  { baris: 7, nama: "Dimas Pratama", alasan: "nomor tidak valid" },
  { baris: 12, nama: "Hendra Wijaya", alasan: "nomor tidak valid" },
  { baris: 30, nama: "Rina Marlina", alasan: "kelas kosong" },
];

export default function ImporSiswaPage() {
  const [file, setFile] = useState<string | null>(null);
  const [selesai, setSelesai] = useState(false);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        href="/siswa"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft hover:text-blush-700"
      >
        <IconArrowLeft width={15} height={15} />
        Kembali ke Data Siswa
      </Link>

      <Card>
        <div className="border-b border-line pb-4">
          <h2 className="text-[15px] font-bold text-ink">Impor siswa dari Excel</h2>
          <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
            Masukkan banyak siswa sekaligus. Baris yang gagal dilaporkan per baris, baris
            yang valid tetap tersimpan.
          </p>
        </div>

        {/* Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) {
              setFile(f.name);
              setSelesai(false);
            }
          }}
          className={cn(
            "mt-5 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors",
            drag
              ? "border-blush-400 bg-blush-50"
              : file
                ? "border-sage/40 bg-sage-soft/50"
                : "border-line-strong bg-blush-50/40",
          )}
        >
          <span
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-2xl",
              file ? "bg-sage-soft text-sage" : "bg-blush-100 text-blush-500",
            )}
          >
            {file ? <IconFile width={22} height={22} /> : <IconUpload width={22} height={22} />}
          </span>

          {file ? (
            <>
              <p className="text-[13px] font-bold text-ink">{file}</p>
              <p className="text-[11.5px] text-ink-faint">48 KB · siap diimpor</p>
              <button
                onClick={() => {
                  setFile(null);
                  setSelesai(false);
                }}
                className="mt-1 text-[11.5px] font-semibold text-coral hover:underline"
              >
                Ganti berkas
              </button>
            </>
          ) : (
            <>
              <p className="text-[13px] font-bold text-ink">
                Tarik berkas ke sini, atau pilih dari komputer
              </p>
              <p className="text-[11.5px] text-ink-faint">
                Format .xlsx atau .xls · maksimal 5 MB
              </p>
              <Button
                size="sm"
                variant="secondary"
                className="mt-2"
                onClick={() => inputRef.current?.click()}
              >
                Pilih Berkas
              </Button>
              <input
                ref={inputRef}
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setFile(f.name);
                    setSelesai(false);
                  }
                }}
              />
            </>
          )}
        </div>

        {/* Ketentuan kolom */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-blush-50/50 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-blush-600">
              Kolom wajib
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {["nama", "kelas", "nomor"].map((k) => (
                <span
                  key={k}
                  className="rounded-md bg-white px-2 py-0.5 font-mono text-[11.5px] font-semibold text-ink-soft shadow-soft"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <IconDownload width={14} height={14} />
            Unduh contoh berkas
          </Button>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2 border-t border-line pt-4">
          <Link href="/siswa">
            <Button variant="secondary">Batal</Button>
          </Link>
          <Button disabled={!file} onClick={() => setSelesai(true)}>
            <IconUpload width={15} height={15} />
            Impor 35 Baris
          </Button>
        </div>
      </Card>

      {/* Hasil impor */}
      {selesai && (
        <div className="animate-rise space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <ResultStat label="Total baris" value="35" tone="neutral" />
            <ResultStat label="Berhasil" value="32" tone="sage" />
            <ResultStat label="Gagal" value="3" tone="coral" />
          </div>

          <Alert tone="warning" title="3 baris tidak dapat diimpor">
            Baris yang valid sudah tersimpan. Perbaiki baris di bawah pada berkas Excel,
            lalu impor ulang hanya baris tersebut.
          </Alert>

          <Card padded={false}>
            <div className="px-5 pt-5">
              <h3 className="text-[14px] font-bold text-ink">Rincian baris gagal</h3>
            </div>
            <div className="mt-3">
              <TableWrap>
                <thead>
                  <tr>
                    <Th className="w-20">Baris</Th>
                    <Th>Nama</Th>
                    <Th>Alasan</Th>
                  </tr>
                </thead>
                <tbody>
                  {HASIL_GAGAL.map((r) => (
                    <tr key={r.baris}>
                      <Td className="font-mono text-[12px] text-ink-faint">#{r.baris}</Td>
                      <Td className="font-semibold text-ink">{r.nama}</Td>
                      <Td>
                        <Badge tone="danger">
                          <IconWarning width={11} height={11} />
                          {r.alasan}
                        </Badge>
                      </Td>
                    </tr>
                  ))}
                </tbody>
              </TableWrap>
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-3.5">
              <p className="text-[11.5px] text-ink-faint">
                Impor dijalankan dalam satu transaksi per baris.
              </p>
              <Link href="/siswa">
                <Button size="sm">
                  <IconCheck width={14} height={14} />
                  Selesai
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function ResultStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "neutral" | "sage" | "coral";
}) {
  const map = {
    neutral: "bg-blush-100 text-ink-soft",
    sage: "bg-sage-soft text-sage",
    coral: "bg-coral-soft text-coral",
  } as const;
  return (
    <Card className="py-3.5">
      <p className="text-[11px] font-bold uppercase tracking-wide text-ink-faint">{label}</p>
      <p className={cn("mt-1 inline-block rounded-lg px-2 py-0.5 text-[18px] font-extrabold", map[tone])}>
        {value}
      </p>
    </Card>
  );
}
