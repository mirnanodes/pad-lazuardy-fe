export const RELIGIONS = ["islam", "kristen", "katolik", "hindu", "buddha", "konghucu"];
export const DAYS = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"];

/** Ubah profil dari server menjadi isian formulir. */
export function toTutorForm(profile) {
  return {
    name: profile.name || "",
    gender: profile.gender || "",
    dateOfBirth: profile.dateOfBirth || "",
    phone: profile.phone || "",
    religion: profile.religion || "",
    address: { ...profile.address },
    latitude: profile.latitude,
    longitude: profile.longitude,
    bank: "",
    rekening: "",
    lesson: {
      courseMode: profile.courseMode || "",
      description: profile.description || "",
      learningMethod: profile.learningMethod || "",
      qualification: [...profile.qualification],
      schedules: profile.schedules.flatMap(({ day, slots }) =>
        slots.map(({ time }) => ({ day, time }))
      ),
    },
    experience: profile.experience || "",
    organization: "",
  };
}

const isBlank = (value) => !String(value ?? "").trim();

export function validatePersonal(form) {
  const required = [form.name, form.gender, form.dateOfBirth, form.phone, form.religion];
  if (required.some(isBlank)) return "Lengkapi semua data pribadi.";
  if (Object.values(form.address).some(isBlank)) {
    return "Lengkapi alamat, dari provinsi sampai alamat lengkap.";
  }
  if (isBlank(form.bank) !== isBlank(form.rekening)) {
    return "Nama bank dan nomor rekening harus diisi keduanya.";
  }
  return "";
}

export function validateLesson({ courseMode, description, learningMethod, qualification, schedules }) {
  if ([courseMode, description, learningMethod].some(isBlank)) {
    return "Lengkapi metode, deskripsi diri, dan cara mengajar.";
  }
  if (!qualification.length || qualification.some(isBlank)) return "Isi minimal satu keahlian.";
  if (!schedules.length || schedules.some(({ day, time }) => !day || !time)) {
    return "Isi minimal satu jadwal mengajar, lengkap dengan hari dan jamnya.";
  }
  const keys = schedules.map(({ day, time }) => `${day} ${time}`);
  if (new Set(keys).size < keys.length) return "Ada jadwal mengajar yang sama.";
  return "";
}
