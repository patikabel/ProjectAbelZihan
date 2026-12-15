/**
 * Data contoh untuk keperluan UI/UX.
 * Belum terhubung ke database — seluruh nilai di bawah statis.
 */

export type StatusTagihan = "belum_bayar" | "lunas" | "dibatalkan";
export type JenisNotif = "H-3" | "H-1" | "H+3" | "H+7" | "manual";
export type StatusKirim = "pending" | "sukses" | "gagal" | "dilewati";

export interface Siswa {
  id: string;
  nama: string;
  kelas: string;
  nomor: string;
  nomorValid: boolean;
  aktif: boolean;
}

export interface Tagihan {
  id: string;
  idSiswa: string;
  nama: string;
  kelas: string;
  bulan: number;
  tahun: number;
  nominal: number;
  jatuhTempo: string;
  status: StatusTagihan;
  metode?: "tunai" | "transfer";
  dibayarPada?: string;
  alasanBatal?: string;
}

export interface LogNotifikasi {
  id: string;
  waktu: string;
  nama: string;
  kelas: string;
  jenis: JenisNotif;
  nomor: string;
  status: StatusKirim;
  respons?: string;
  idTagihan: string;
  tagihanLunas: boolean;
  kirimUlangHariIni: number;
}

export const SEKOLAH = {
  nama: "SD Negeri 1 Harapan Bunda",
  alamat: "Jl. Melati No. 24, Bandung",
  tahunAjaran: "2026/2027",
};

export const BENDAHARA = {
  nama: "Ratna Puspita",
  email: "ratna@sekolah.id",
  peran: "Bendahara",
};

export const PERIODE = { bulan: 12, tahun: 2026 };

/* ── Siswa ─────────────────────────────────────────────── */

export const DAFTAR_SISWA: Siswa[] = [
  { id: "s1", nama: "Ahmad Fauzi", kelas: "VII A", nomor: "628123456789", nomorValid: true, aktif: true },
  { id: "s2", nama: "Siti Nurhaliza", kelas: "VII A", nomor: "628129876543", nomorValid: true, aktif: true },
  { id: "s3", nama: "Dimas Pratama", kelas: "VII A", nomor: "0812", nomorValid: false, aktif: true },
  { id: "s4", nama: "Budi Santoso", kelas: "VII B", nomor: "628551234567", nomorValid: true, aktif: true },
  { id: "s5", nama: "Ani Lestari", kelas: "VII B", nomor: "628551234567", nomorValid: true, aktif: true },
  { id: "s6", nama: "Eka Putri", kelas: "VIII A", nomor: "628123450011", nomorValid: true, aktif: true },
  { id: "s7", nama: "Fajar Nugroho", kelas: "VIII A", nomor: "628123450012", nomorValid: true, aktif: true },
  { id: "s8", nama: "Gita Permata", kelas: "VIII B", nomor: "628123450013", nomorValid: true, aktif: true },
  { id: "s9", nama: "Hendra Wijaya", kelas: "VIII B", nomor: "12345", nomorValid: false, aktif: true },
  { id: "s10", nama: "Indah Sari", kelas: "IX A", nomor: "628123450015", nomorValid: true, aktif: true },
  { id: "s11", nama: "Joko Susilo", kelas: "IX A", nomor: "628123450016", nomorValid: true, aktif: true },
  { id: "s12", nama: "Citra Dewi", kelas: "IX C", nomor: "628137654321", nomorValid: true, aktif: false },
];

/** Nomor yang dipakai lebih dari satu siswa (BR-F02-02) */
export const NOMOR_BERBAGI: Record<string, number> = {
  "628551234567": 2,
};

export const DAFTAR_KELAS = ["VII A", "VII B", "VIII A", "VIII B", "IX A", "IX C"];

/* ── Tagihan ───────────────────────────────────────────── */

export const DAFTAR_TAGIHAN: Tagihan[] = [
  { id: "t1", idSiswa: "s1", nama: "Ahmad Fauzi", kelas: "VII A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t2", idSiswa: "s2", nama: "Siti Nurhaliza", kelas: "VII A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "lunas", metode: "transfer", dibayarPada: "2026-12-08" },
  { id: "t3", idSiswa: "s3", nama: "Dimas Pratama", kelas: "VII A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t4", idSiswa: "s4", nama: "Budi Santoso", kelas: "VII B", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t5", idSiswa: "s5", nama: "Ani Lestari", kelas: "VII B", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "lunas", metode: "tunai", dibayarPada: "2026-12-09" },
  { id: "t6", idSiswa: "s6", nama: "Eka Putri", kelas: "VIII A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "lunas", metode: "transfer", dibayarPada: "2026-12-05" },
  { id: "t7", idSiswa: "s7", nama: "Fajar Nugroho", kelas: "VIII A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t8", idSiswa: "s8", nama: "Gita Permata", kelas: "VIII B", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "dibatalkan", alasanBatal: "Siswa pindah sekolah" },
  { id: "t9", idSiswa: "s9", nama: "Hendra Wijaya", kelas: "VIII B", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t10", idSiswa: "s10", nama: "Indah Sari", kelas: "IX A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "lunas", metode: "tunai", dibayarPada: "2026-12-07" },
  { id: "t11", idSiswa: "s11", nama: "Joko Susilo", kelas: "IX A", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "belum_bayar" },
  { id: "t12", idSiswa: "s12", nama: "Citra Dewi", kelas: "IX C", bulan: 12, tahun: 2026, nominal: 150000, jatuhTempo: "2026-12-10", status: "dibatalkan", alasanBatal: "Salah input nominal" },
];

/* ── Log notifikasi ────────────────────────────────────── */

export const DAFTAR_LOG: LogNotifikasi[] = [
  { id: "n1", waktu: "2026-12-14T08:00:12", nama: "Ahmad Fauzi", kelas: "VII A", jenis: "H-3", nomor: "628123456789", status: "sukses", respons: '{"status": true, "id": ["104822"]}', idTagihan: "t1", tagihanLunas: false, kirimUlangHariIni: 0 },
  { id: "n2", waktu: "2026-12-14T08:00:14", nama: "Siti Nurhaliza", kelas: "VII A", jenis: "H-3", nomor: "628129876543", status: "gagal", respons: '{"status": false, "reason": "device disconnected"}', idTagihan: "t2", tagihanLunas: true, kirimUlangHariIni: 0 },
  { id: "n3", waktu: "2026-12-14T08:00:16", nama: "Budi Santoso", kelas: "VII B", jenis: "H-3", nomor: "628551234567", status: "gagal", respons: '{"status": false, "reason": "quota exceeded"}', idTagihan: "t4", tagihanLunas: false, kirimUlangHariIni: 0 },
  { id: "n4", waktu: "2026-12-14T08:00:18", nama: "Eka Putri", kelas: "VIII A", jenis: "H-3", nomor: "628123450011", status: "sukses", respons: '{"status": true, "id": ["104823"]}', idTagihan: "t6", tagihanLunas: true, kirimUlangHariIni: 0 },
  { id: "n5", waktu: "2026-12-14T08:00:20", nama: "Fajar Nugroho", kelas: "VIII A", jenis: "H-3", nomor: "628123450012", status: "dilewati", respons: "Proses dihentikan setelah 5 kegagalan berturut-turut", idTagihan: "t7", tagihanLunas: false, kirimUlangHariIni: 0 },
  { id: "n6", waktu: "2026-12-13T08:00:11", nama: "Indah Sari", kelas: "IX A", jenis: "H-1", nomor: "628123450015", status: "sukses", respons: '{"status": true, "id": ["104701"]}', idTagihan: "t10", tagihanLunas: true, kirimUlangHariIni: 0 },
  { id: "n7", waktu: "2026-12-13T08:00:13", nama: "Joko Susilo", kelas: "IX A", jenis: "H-1", nomor: "628123450016", status: "sukses", respons: '{"status": true, "id": ["104702"]}', idTagihan: "t11", tagihanLunas: false, kirimUlangHariIni: 1 },
  { id: "n8", waktu: "2026-12-13T08:00:15", nama: "Hendra Wijaya", kelas: "VIII B", jenis: "H-1", nomor: "12345", status: "gagal", respons: '{"status": false, "reason": "invalid phone number"}', idTagihan: "t9", tagihanLunas: false, kirimUlangHariIni: 0 },
  { id: "n9", waktu: "2026-12-12T08:00:10", nama: "Ahmad Fauzi", kelas: "VII A", jenis: "manual", nomor: "628123456789", status: "sukses", respons: '{"status": true, "id": ["104590"]}', idTagihan: "t1", tagihanLunas: false, kirimUlangHariIni: 0 },
  { id: "n10", waktu: "2026-12-12T08:00:12", nama: "Dimas Pratama", kelas: "VII A", jenis: "H-1", nomor: "0812", status: "gagal", respons: '{"status": false, "reason": "invalid phone number"}', idTagihan: "t3", tagihanLunas: false, kirimUlangHariIni: 2 },
];

/* ── Ringkasan dashboard ───────────────────────────────── */

export const RINGKASAN = {
  totalNominal: 24_000_000,
  totalDibayar: 18_750_000,
  totalTunggakan: 5_250_000,
  totalDibatalkan: 300_000,
  jumlahSiswaMenunggak: 35,
  persentaseKetercapaian: 78.1,
};

export const STATUS_PENGINGAT = {
  terakhirBerjalan: "2026-12-14T08:00:03",
  berjalanHariIni: true,
  kandidat: 16,
  sukses: 13,
  gagal: 2,
  dilewati: 1,
  dihentikanDini: true,
  peringatan: "Proses berhenti lebih awal karena gateway bermasalah.",
};

export const REKAP_KELAS = [
  { kelas: "VII A", jumlahSiswa: 32, jumlahTagihan: 32, nominalTertagih: 4_800_000, nominalDibayar: 3_750_000, nominalTunggakan: 1_050_000, nominalDibatalkan: 0 },
  { kelas: "VII B", jumlahSiswa: 30, jumlahTagihan: 30, nominalTertagih: 4_500_000, nominalDibayar: 4_500_000, nominalTunggakan: 0, nominalDibatalkan: 0 },
  { kelas: "VIII A", jumlahSiswa: 31, jumlahTagihan: 31, nominalTertagih: 4_650_000, nominalDibayar: 3_100_000, nominalTunggakan: 1_550_000, nominalDibatalkan: 0 },
  { kelas: "VIII B", jumlahSiswa: 33, jumlahTagihan: 33, nominalTertagih: 4_950_000, nominalDibayar: 3_400_000, nominalTunggakan: 1_550_000, nominalDibatalkan: 150_000 },
  { kelas: "IX A", jumlahSiswa: 34, jumlahTagihan: 34, nominalTertagih: 5_100_000, nominalDibayar: 4_000_000, nominalTunggakan: 1_100_000, nominalDibatalkan: 150_000 },
];

export const RINGKASAN_NOTIFIKASI = [
  { jenis: "H-3" as JenisNotif, sukses: 88, gagal: 3, belumTerkirim: 2 },
  { jenis: "H-1" as JenisNotif, sukses: 80, gagal: 1, belumTerkirim: 5 },
  { jenis: "H+3" as JenisNotif, sukses: 20, gagal: 0, belumTerkirim: 3 },
  { jenis: "H+7" as JenisNotif, sukses: 8, gagal: 0, belumTerkirim: 2 },
];

/* ── Pratinjau generate tagihan ────────────────────────── */

export const PRATINJAU = {
  siswaAktif: 32,
  akanDilewati: 0,
  nomorTidakValid: 2,
  akanDibuat: 32,
  peringatan: [
    "Jatuh tempo kurang dari 3 hari. Pengingat H-3 tidak akan terkirim untuk tagihan ini.",
  ],
};
