import { api } from "./http";

// Backend belum punya endpoint katalog paket, hanya detail per id
const PACKAGE_IDS = [1, 2, 3, 4, 5];

function parseBenefit(benefit) {
  if (Array.isArray(benefit)) return benefit;
  try {
    return JSON.parse(benefit) || [];
  } catch {
    return benefit ? [benefit] : [];
  }
}

export async function getPackage(id) {
  const { data } = await api(`/package/order/${id}`);
  const original = Number(data.price);
  const discount = Number(data.discount) || 0;
  return {
    id: data.id,
    nama: data.name,
    hargaAsli: original,
    hargaDiskon: Math.round(original * (1 - discount / 100)),
    diskon: discount,
    deskripsi: data.description,
    fitur: parseBenefit(data.benefit),
  };
}

export async function getPackages() {
  const results = await Promise.allSettled(PACKAGE_IDS.map(getPackage));
  const packages = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  if (packages.length === 0) throw results[0].reason;
  return packages;
}

export async function getPaymentHistory() {
  const { data } = await api("/payment/history");
  return data;
}

/** Membuat order dan mengembalikan id pembayarannya. */
export async function createOrder({ packageId, amount, paymentMethod }) {
  await api("/package/order", {
    method: "POST",
    body: { package_id: packageId, total_amount: amount, payment_method: paymentMethod },
  });
  // Respons order tidak menyertakan id, jadi diambil dari riwayat terbaru
  const history = await getPaymentHistory();
  return Math.max(...history.map((payment) => payment.payment_id));
}

export function uploadPaymentProof(paymentId, file) {
  const body = new FormData();
  // Walau bernama order_id, backend mencocokkannya dengan id pembayaran
  body.append("order_id", paymentId);
  body.append("file_upload", file);
  return api("/package/payment", { method: "POST", body });
}
