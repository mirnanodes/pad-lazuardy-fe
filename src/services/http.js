import { clearSession, getToken } from "./session";

export const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, { status = 0, data = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

let onUnauthorized = () => {};

/** Dipanggil saat token ditolak server, dipasang oleh router. */
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

function errorMessage(status, data) {
  // 404 bawaan Laravel untuk route yang memang tidak ada
  if (status === 404 && /^The route .* could not be found/.test(data?.message)) {
    return "Fitur ini belum tersedia di server.";
  }
  if (status >= 500) return "Terjadi kesalahan di server. Coba lagi nanti.";
  const firstValidation = data?.errors && Object.values(data.errors).flat()[0];
  return (
    firstValidation || data?.message || data?.error || `Permintaan gagal (${status}).`
  );
}

function buildUrl(path, params) {
  const query = new URLSearchParams(
    Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== "")
  ).toString();
  return `${API_BASE}/api${path}${query ? `?${query}` : ""}`;
}

/**
 * Semua permintaan ke backend lewat sini.
 * `body` boleh objek biasa (dikirim sebagai JSON) atau FormData.
 */
export async function api(path, { method = "GET", body, params, token = getToken() } = {}) {
  const isFormData = body instanceof FormData;
  const headers = { Accept: "application/json" };
  if (body !== undefined && !isFormData) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(buildUrl(path, params), {
      method,
      headers,
      body: body === undefined || isFormData ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Tidak dapat terhubung ke server. Periksa koneksi internet Anda.");
  }

  const data = await response.json().catch(() => null);
  if (response.ok) return data;

  if (response.status === 401 && token && token === getToken()) {
    clearSession();
    onUnauthorized();
  }
  throw new ApiError(errorMessage(response.status, data), {
    status: response.status,
    data,
  });
}
