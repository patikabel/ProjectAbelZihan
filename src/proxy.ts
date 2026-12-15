import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "spp_session";

/**
 * Penjaga rute sebelum halaman dirender.
 * Semua path ikut dijaga (kecuali aset statis), termasuk path yang tidak
 * dikenal, supaya pengguna yang belum masuk tidak pernah melihat halaman 404
 * — misalnya saat menekan tombol Back setelah keluar.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sesi = request.cookies.get(SESSION_COOKIE)?.value;

  if (pathname === "/login") {
    // Sudah masuk tidak perlu melihat halaman login lagi.
    if (sesi) return NextResponse.redirect(new URL("/dashboard", request.url));
    return NextResponse.next();
  }

  if (!sesi) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
