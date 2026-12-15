const BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const NAMA_BULAN = BULAN;

/** Rp150.000 — tanpa desimal, sesuai BR-07 */
export function rupiah(nilai: number): string {
  return "Rp" + nilai.toLocaleString("id-ID");
}

/** Rp150.000 tanpa awalan, untuk tabel yang sudah berjudul nominal */
export function angka(nilai: number): string {
  return nilai.toLocaleString("id-ID");
}

/** 10 Desember 2026 */
export function tanggalPanjang(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

/** 10/12/2026 */
export function tanggalPendek(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

/** 10/12 08:00 */
export function waktuLog(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm} ${hh}:${mi}`;
}

/** 62812••••89 — 5 digit awal dan 2 digit akhir (BR-F06-05) */
export function samarkanNomor(nomor: string): string {
  if (nomor.length <= 7) return nomor;
  return nomor.slice(0, 5) + "••••" + nomor.slice(-2);
}

export function persen(nilai: number): string {
  return nilai.toLocaleString("id-ID", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

/**
 * Normalisasi nomor WhatsApp ke format 62 diikuti 9–13 digit (BR-08).
 * Nomor seluler Indonesia selalu dimulai 628 setelah kode negara, sehingga
 * nomor telepon rumah seperti 021-1234567 ditolak.
 */
export function normalisasiNomor(input: string): string | null {
  const bersih = input.replace(/[\s\-().+]/g, "");
  if (!/^\d+$/.test(bersih)) return null;

  let hasil = bersih;
  if (hasil.startsWith("0")) hasil = "62" + hasil.slice(1);
  else if (hasil.startsWith("8")) hasil = "62" + hasil;
  else if (!hasil.startsWith("62")) return null;

  return /^628\d{8,12}$/.test(hasil) ? hasil : null;
}
