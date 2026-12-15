export const SESSION_COOKIE = "spp_session";

/** Sesi berlaku 8 jam, sesuai masa berlaku token di PRD. */
const MAX_AGE = 60 * 60 * 8;

export function setSession() {
  document.cookie = `${SESSION_COOKIE}=1; path=/; max-age=${MAX_AGE}; samesite=lax`;
}

export function clearSession() {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0; samesite=lax`;
}

export function hasSession() {
  return document.cookie
    .split("; ")
    .some((c) => c.startsWith(`${SESSION_COOKIE}=`) && c.split("=")[1] !== "");
}
