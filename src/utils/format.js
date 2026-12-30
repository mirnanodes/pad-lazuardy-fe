import { API_BASE } from "@/services/http";

export const formatRupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

/** Backend mengirim tanggal tanpa jam sebagai tengah malam UTC, jadi hanya bagian tanggalnya yang dipakai. */
export function parseDateOnly(value) {
  if (value instanceof Date) return value;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || "");
  return match ? new Date(+match[1], match[2] - 1, +match[3]) : null;
}

export function formatDate(value, options = { day: "numeric", month: "long", year: "numeric" }) {
  const date = parseDateOnly(value);
  return date ? date.toLocaleDateString("id-ID", options) : "-";
}

export const formatDateWithDay = (value) =>
  formatDate(value, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** YYYY-MM-DD menurut zona waktu pengguna (toISOString bisa mundur sehari). */
export function toDateKey(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const formatTime = (value) => (value ? value.slice(0, 5) : "-");

export const capitalize = (value) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "";

export const formatGender = (value) =>
  ({ male: "Laki-laki", female: "Perempuan" })[toApiGender(value)] || "";

export function toApiGender(value) {
  const gender = String(value || "").toLowerCase();
  if (["male", "pria", "laki-laki"].includes(gender)) return "male";
  if (["female", "wanita", "perempuan"].includes(gender)) return "female";
  return "";
}

export function formatClass(className) {
  const grade = Number(/\d+/.exec(className || "")?.[0]);
  if (!grade) return className || "";
  const level = grade <= 6 ? "SD" : grade <= 9 ? "SMP" : "SMA";
  return `Kelas ${grade} ${level}`;
}

/** home_address kadang berupa objek, kadang string JSON. */
export function parseAddress(value) {
  if (!value) return {};
  if (typeof value === "object") return value;
  try {
    const parsed = JSON.parse(value);
    return typeof parsed === "string" ? parseAddress(parsed) : parsed || {};
  } catch {
    return { street: value };
  }
}

/** Path file dari backend bisa berupa URL penuh atau path relatif di storage. */
export function storageUrl(path) {
  if (!path || path === "N/A" || path === "default") return "";
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.replace(/^\/+/, "").replace(/^storage\//, "");
  return clean ? `${API_BASE}/storage/${clean}` : "";
}

export const avatarUrl = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}&size=200&background=0C447C&color=fff&bold=true`;

export const photoUrl = (path, name) => storageUrl(path) || avatarUrl(name);

export function mapEmbedUrl({ latitude, longitude, address } = {}) {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);
  if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    return `https://www.google.com/maps?q=${lat},${lng}&hl=id&z=15&output=embed`;
  }
  if (address) {
    return `https://www.google.com/maps?q=${encodeURIComponent(address)}&hl=id&z=13&output=embed`;
  }
  return null;
}

export function whatsappUrl(number, text = "") {
  const digits = String(number || "").replace(/\D/g, "").replace(/^0/, "62");
  if (digits.length < 9) return "";
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
