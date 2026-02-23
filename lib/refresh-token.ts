/**
 * Refresh token tanpa memakai axios (agar tidak mengirim Bearer yang sudah expired).
 * BE: access token 15 menit, refresh token 7 hari.
 * Pola yang diinginkan:
 * - Refresh token → HttpOnly cookie
 * - Access token → hanya di memory (state)
 */

function getBaseURL(): string {
  if (typeof window === "undefined") return "";
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
}

export interface RefreshResult {
  access_token: string;
}

/**
 * Panggil POST /refresh dengan credentials: "include" (mengirim cookie HttpOnly).
 * Tidak memakai axios agar request tidak membawa Authorization: Bearer <expired>.
 */
export async function refreshAccessToken(): Promise<string> {
  const baseURL = getBaseURL();
  const res = await fetch(`${baseURL}/refresh`, {
    method: "POST",
    credentials: "include",
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message = data?.error ?? "Refresh gagal";
    throw new Error(message);
  }

  if (!data?.success || !data?.data?.access_token) {
    throw new Error("Invalid refresh response");
  }

  return data.data.access_token;
}
