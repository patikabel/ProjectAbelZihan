"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, Field, Input, Select, cn } from "@/components/ui";
import { IconArrowLeft, IconCheck, IconWarning, IconPhone } from "@/components/icons";
import { DAFTAR_KELAS } from "@/lib/mock";
import { normalisasiNomor } from "@/lib/format";

export default function SiswaBaruPage() {
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("VII A");
  const [nomor, setNomor] = useState("");
  const [touched, setTouched] = useState(false);

  const hasilNormalisasi = useMemo(() => normalisasiNomor(nomor), [nomor]);
  const namaError = touched && !nama.trim() ? "Nama wajib diisi." : "";

  function simpan(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!nama.trim()) return;
    router.push("/siswa");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href="/siswa"
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-soft hover:text-blush-700"
      >
        <IconArrowLeft width={15} height={15} />
        Kembali ke Data Siswa
      </Link>

      <Card>
        <div className="border-b border-line pb-4">
          <h2 className="text-[15px] font-bold text-ink">Tambah siswa</h2>
          <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
            Nomor WhatsApp orang tua dipakai untuk seluruh pengingat SPP siswa ini.
          </p>
        </div>

        <form onSubmit={simpan} className="mt-5 space-y-5">
          <Field label="Nama lengkap" required error={namaError}>
            <Input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="Contoh: Ahmad Fauzi"
            />
          </Field>

          <Field label="Kelas" required>
            <Select value={kelas} onChange={(e) => setKelas(e.target.value)}>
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
            hint="Boleh ditulis 08xx, +62xxx, atau 62xxx. Sistem akan menormalkan sendiri."
          >
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint">
                <IconPhone width={16} height={16} />
              </span>
              <Input
                value={nomor}
                onChange={(e) => setNomor(e.target.value)}
                placeholder="08123456789"
                className="pl-10"
                inputMode="tel"
              />
            </div>
          </Field>

          {/* Pratinjau normalisasi */}
          {nomor.trim() !== "" && (
            <div
              className={cn(
                "rounded-xl border px-4 py-3",
                hasilNormalisasi
                  ? "border-sage/25 bg-sage-soft"
                  : "border-amber/25 bg-amber-soft",
              )}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={cn(
                    "mt-0.5 shrink-0",
                    hasilNormalisasi ? "text-sage" : "text-amber",
                  )}
                >
                  {hasilNormalisasi ? (
                    <IconCheck width={16} height={16} />
                  ) : (
                    <IconWarning width={16} height={16} />
                  )}
                </span>
                <div className="min-w-0">
                  {hasilNormalisasi ? (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-sage">
                        Nomor setelah normalisasi
                      </p>
                      <p className="mt-0.5 font-mono text-[14px] font-bold text-ink">
                        {hasilNormalisasi}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber">
                        Nomor belum valid
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
                        Data tetap boleh disimpan, tetapi siswa ini tidak akan pernah
                        dikirimi pengingat sampai nomornya diperbaiki.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <Button type="button" variant="secondary" onClick={() => router.push("/siswa")}>
              Batal
            </Button>
            <Button type="submit">
              <IconCheck width={15} height={15} />
              Simpan Siswa
            </Button>
          </div>
        </form>
      </Card>

      <div className="flex items-start gap-2 px-1">
        <Badge tone="blush">Catatan</Badge>
        <p className="text-[11.5px] leading-relaxed text-ink-faint">
          Satu nomor boleh dipakai beberapa siswa bersaudara. Sistem akan menandainya
          agar tidak dianggap salah input.
        </p>
      </div>
    </div>
  );
}
