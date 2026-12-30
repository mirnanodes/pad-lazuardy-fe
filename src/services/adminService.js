import { api, ApiError } from "./http";
import { getTutorProfile } from "./tutorService";
import {
  capitalize,
  formatClass,
  formatDate,
  formatGender,
  parseAddress,
  storageUrl,
} from "@/utils/format";

export async function getStatistics() {
  const data = await api("/admin/analytic");
  return {
    totalStudents: data.total_student || 0,
    totalTutors: data.total_tutor || 0,
    monthlyTransactions: data.total_transaction || 0,
    averageRating: (Number(data.average_rating) || 0).toFixed(1),
  };
}

/** Cari satu data di daftar berhalaman, untuk endpoint yang tidak punya detail. */
async function findInPages(path, pick, matches) {
  for (let page = 1, last = 1; page <= last; page++) {
    const { data, last_page: lastPage } = pick(await api(path, { params: { page } }));
    const found = data.find(matches);
    if (found) return found;
    last = lastPage;
  }
  return null;
}

// --- Verifikasi tutor ---

export async function getPendingTutors() {
  const { tutors } = await api("/verify/tutor");
  return tutors.data.map((tutor) => ({
    id: tutor.user.id,
    name: tutor.user.name,
    subject: tutor.subjects?.map((s) => s.name).join(", ") || "-",
    status: "Menunggu Verifikasi",
  }));
}

export async function getTutorApplication(id) {
  const [profile, pending] = await Promise.all([
    getTutorProfile(id),
    findInPages(
      "/verify/tutor",
      (response) => response.tutors,
      (tutor) => tutor.user.id === Number(id)
    ),
  ]);
  const fileUrl = (type) =>
    storageUrl(pending?.files?.find((file) => file.type === type)?.path_url);
  return {
    ...profile,
    email: pending?.user.email || "",
    organization: pending?.organization || [],
    documents: { cv: fileUrl("cv"), ktp: fileUrl("ktp"), ijazah: fileUrl("ijazah") },
  };
}

export const approveTutor = (userId) =>
  api("/verify/tutor/approve", { method: "PATCH", body: { user_id: userId } });

export const rejectTutor = (userId) =>
  api("/verify/tutor/reject", { method: "PATCH", body: { user_id: userId } });

// --- Verifikasi pembayaran ---

export async function getPendingPayments() {
  const { data } = await api("/admin/student");
  return data.map((payment) => ({
    id: payment.id,
    studentName: payment.order?.user?.name || "-",
    package: payment.order?.package?.name || "-",
    status: "Menunggu Verifikasi",
  }));
}

const findPendingPayment = (id) =>
  findInPages("/admin/student", (response) => response, (p) => p.id === Number(id));

export async function getPaymentDetail(id) {
  const payment = await findPendingPayment(id);
  if (!payment) throw new ApiError("Pembayaran tidak ditemukan atau sudah diproses.");
  const user = payment.order?.user || {};
  const student = user.student || {};
  const address = parseAddress(user.home_address);
  return {
    payment: {
      id: payment.id,
      packageName: payment.order?.package?.name || "-",
      status: "Menunggu Verifikasi",
      proofUrl: storageUrl(payment.proof_image_url),
      amount: payment.amount,
    },
    student: {
      namaLengkap: user.name,
      email: user.email,
      jenisKelamin: formatGender(user.gender),
      tanggalLahir: formatDate(user.date_of_birth),
      noTelepon: user.telephone_number,
      agama: capitalize(user.religion),
      provinsi: address.province,
      kota: address.regency,
      kecamatan: address.district,
      desa: address.subdistrict,
      alamatLengkap: address.street,
      kelas: formatClass(String(student.class_id || "")),
      namaOrangTua: student.parent,
      nomorOrangTua: student.parent_telephone_number,
    },
  };
}

async function reviewPayment(id, action) {
  await api(`/admin/student/${id}/${action}`, { method: "PATCH" });
  // Server bisa menjawab "success" tanpa menyimpan apa pun, jadi hasilnya dicek ulang
  if (await findPendingPayment(id)) {
    throw new ApiError("Server belum menyimpan perubahan status pembayaran ini.");
  }
}

export const acceptPayment = (id) => reviewPayment(id, "accept");
export const rejectPayment = (id) => reviewPayment(id, "reject");

// --- Kelola tutor dan gaji ---

export async function getTutorSalaries() {
  const { data } = await api("/admin/tutor-salary");
  return data.map((t) => ({ id: t.user_id, name: t.name, email: t.email, salary: t.salary }));
}

export async function getTutors() {
  const salaries = await getTutorSalaries();
  return Promise.all(
    salaries.map(async (tutor) => ({ ...(await getTutorProfile(tutor.id)), ...tutor }))
  );
}

export async function getTutorWithSalary(id) {
  const [profile, { data }] = await Promise.all([
    getTutorProfile(id),
    api(`/admin/tutor-salary/${id}`),
  ]);
  return {
    ...profile,
    email: data.email,
    salary: data.salary,
    bank: data.bank,
    rekening: data.rekening,
  };
}

export async function getSalaryHistory(id) {
  const { data, total_paid: totalPaid } = await api(`/admin/tutor-salary/${id}/history`);
  return {
    totalPaid,
    items: data.map((item) => ({
      id: item.id,
      date: formatDate(item.paid_at),
      amount: item.amount,
      link: item.invoice_url,
      note: item.note,
    })),
  };
}

/** Membayar seluruh gaji tutor yang belum dibayar. Nominalnya ditentukan server. */
export function paySalary(id, { file, paymentMethod, note }) {
  const body = new FormData();
  body.append("invoice_file", file);
  body.append("payment_method", paymentMethod);
  if (note) body.append("note", note);
  return api(`/admin/tutor-salary/${id}/confirm-with-invoice`, { method: "POST", body });
}
