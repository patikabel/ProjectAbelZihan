import Link from "next/link";
import { SessionGuard } from "@/components/session-guard";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-5">
      <SessionGuard />
      <div className="w-full max-w-md text-center">
        <p className="text-[64px] font-extrabold leading-none tracking-tight text-blush-500">
          404
        </p>
        <h1 className="mt-4 text-[20px] font-extrabold tracking-tight text-ink">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-faint">
          Alamat yang Anda buka tidak ada di SPP Reminder. Mungkin salah ketik,
          atau halaman sudah dipindahkan.
        </p>

        <div className="mt-7">
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-blush-500 px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-blush-600"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
