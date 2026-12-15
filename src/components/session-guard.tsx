"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { hasSession } from "@/lib/auth";

/**
 * Penjaga sisi klien. Penjaga di server (proxy) sudah menolak permintaan
 * tanpa sesi, tetapi tombol Back peramban dapat menampilkan halaman dari
 * cache sehingga perlu diperiksa ulang di sini.
 */
export function SessionGuard() {
  const pathname = usePathname();

  useEffect(() => {
    const cek = () => {
      if (!hasSession()) window.location.replace("/login");
    };
    cek();
    window.addEventListener("pageshow", cek);
    return () => window.removeEventListener("pageshow", cek);
  }, [pathname]);

  return null;
}
