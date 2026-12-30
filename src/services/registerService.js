import { api } from "./http";
import { startSession } from "./authService";
import { toApiGender } from "@/utils/format";

export const requestRegisterOtp = ({ email, password, passwordConfirm }) =>
  api("/register", {
    method: "POST",
    body: { email, password, password_confirmation: passwordConfirm },
  });

export const verifyRegisterOtp = ({ email, otp }) =>
  api("/register/verify", { method: "PATCH", body: { email, otp } });

export const resendRegisterOtp = (email) =>
  api("/register/resend-otp", { method: "PATCH", body: { email } });

export function toRegisterPayload(form) {
  const { hari, bulan, tahun } = form.tanggalLahir;
  const pad = (value) => String(value).padStart(2, "0");
  return {
    email: form.email,
    password: form.password,
    password_confirmation: form.passwordConfirm,
    name: form.namaLengkap,
    gender: toApiGender(form.jenisKelamin),
    date_of_birth: `${tahun}-${pad(bulan)}-${pad(hari)}`,
    telephone_number: form.nomorTelepon,
    religion: form.agama,
    province: form.provinsi,
    regency: form.kabupaten,
    district: form.kecamatan,
    subdistrict: form.kelurahan,
    street: form.alamat,
    // Backend mewajibkan koordinat; pusat Surabaya dipakai jika izin lokasi ditolak
    latitude: form.location?.lat ?? -7.3297,
    longitude: form.location?.lng ?? 112.7814,
  };
}

export async function registerStudent(form, school) {
  const { token } = await api("/register/student", {
    method: "PATCH",
    body: {
      ...toRegisterPayload(form),
      school: school.asalSekolah,
      class_id: Number(school.kelas) || null,
      curriculum_id: Number(school.kurikulum) || null,
      parent: school.namaOrangtua,
      parent_telephone_number: school.nomorTeleponOrangtua,
    },
  });
  return startSession(token);
}

const toFileList = (name, url) => (url ? [{ name, path_url: url }] : []);

/** @returns {Promise<{user: object, applicationSaved: boolean}>} */
export async function registerTutor(form, { bank, rekening, pengalaman, organisasi, documents }) {
  const { token } = await api("/register/tutor", {
    method: "PATCH",
    body: { ...toRegisterPayload(form), bank, rekening },
  });
  const user = await startSession(token);

  // Akun sudah jadi di titik ini, jadi kegagalan formulir tidak membatalkan pendaftaran
  try {
    await api("/tutor/apply", {
      method: "POST",
      body: {
        experience: pengalaman,
        organization: [organisasi],
        cv: toFileList(`CV - ${form.namaLengkap}`, documents.cv),
        ktp: toFileList(`KTP - ${form.namaLengkap}`, documents.ktp),
        ijazah: toFileList(`Ijazah - ${form.namaLengkap}`, documents.ijazah),
      },
    });
    return { user, applicationSaved: true };
  } catch {
    return { user, applicationSaved: false };
  }
}
