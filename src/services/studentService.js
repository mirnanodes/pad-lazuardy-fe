import { api } from "./http";
import { parseAddress, toApiGender } from "@/utils/format";

export async function getStudentDashboard() {
  const { data } = await api("/dashboard/student");
  return data;
}

/** Jadwal siswa, dilengkapi tutor_id karena endpoint jadwal hanya mengirim nama tutor. */
export async function getSchedules() {
  const { schedules, my_tutors: tutors } = await getStudentDashboard();
  const tutorIds = new Map((tutors || []).map((t) => [t.tutor_name, t.tutor_id]));
  return (schedules || []).map((s) => ({ ...s, tutor_id: tutorIds.get(s.tutor_name) ?? null }));
}

export async function getStudentProfile() {
  const data = await api("/student/profile");
  // home_address di /me jadi cadangan saat endpoint profil mengembalikan alamat kosong
  if (!data.province) {
    const { user } = await api("/me");
    const { regency, ...address } = parseAddress(user.home_address);
    return { ...data, ...address, city: regency };
  }
  return data;
}

export function updateStudentProfile(form, photo) {
  const body = new FormData();
  const fields = {
    // Laravel tidak membaca file dari request PATCH, jadi dikirim sebagai POST
    _method: "PATCH",
    name: form.namaLengkap,
    telephone_number: form.phone,
    gender: toApiGender(form.jenisKelamin),
    date_of_birth: form.tanggalLahir,
    religion: form.agama.toLowerCase(),
    province: form.alamat.provinsi,
    regency: form.alamat.kota,
    district: form.alamat.kecamatan,
    subdistrict: form.alamat.desa,
    street: form.alamat.detail,
    latitude: form.latitude,
    longitude: form.longitude,
    school: form.sekolah.asalSekolah,
    class_id: /\d+/.exec(form.sekolah.kelas)?.[0],
    parent: form.orangtua.nama,
    parent_telephone_number: form.orangtua.telepon,
    profile_photo_url: photo,
  };
  for (const [key, value] of Object.entries(fields)) {
    if (value !== null && value !== undefined && value !== "") body.append(key, value);
  }
  return api("/student/profile", { method: "POST", body });
}

export const REVIEW_LEVELS = ["sangat baik", "baik", "cukup", "buruk", "sangat buruk"];

export const submitReview = ({ tutorId, rate, review, aspects }) =>
  api("/student/review", {
    method: "POST",
    body: { tutor_id: tutorId, rate, review, ...aspects },
  });

// --- Belum ada endpoint-nya di backend ---

export const submitAttendance = (scheduleId, formData) =>
  api(`/student/attendance/${scheduleId}`, { method: "POST", body: formData });

export const bookSession = ({ tutorId, date, time, price }) =>
  api("/bookings", {
    method: "POST",
    body: { tutor_id: tutorId, schedule_time: `${date} ${time}:00`, price },
  });
