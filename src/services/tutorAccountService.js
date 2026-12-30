import { api } from "./http";
import { getTutorProfile } from "./tutorService";
import { getUser } from "./session";
import { toApiGender } from "@/utils/format";

/** Profil tutor yang sedang login: data pribadi + profil mengajarnya. */
export async function getMyProfile() {
  const [personal, teaching] = await Promise.all([
    api("/tutor/profile"),
    getTutorProfile(getUser().id),
  ]);
  return {
    ...teaching,
    email: personal.email,
    dateOfBirth: personal.date_of_birth?.slice(0, 10) || "",
    religion: personal.religion || "",
    latitude: personal.latitude,
    longitude: personal.longitude,
    address: {
      province: personal.province || "",
      regency: personal.city || "",
      district: personal.district || "",
      subdistrict: personal.subdistrict || "",
      street: personal.street || "",
    },
  };
}

/**
 * Menyimpan data pribadi. Bank hanya dikirim jika diisi karena server tidak
 * pernah menampilkan nilai lamanya.
 * @returns {Promise<boolean>} false jika server mengabaikan perubahan alamat
 */
export async function updatePersonal(form) {
  await api("/tutor/profile", {
    method: "PATCH",
    body: {
      name: form.name,
      gender: toApiGender(form.gender),
      date_of_birth: form.dateOfBirth,
      telephone_number: form.phone,
      religion: form.religion,
      ...form.address,
      ...(form.latitude && form.longitude
        ? { latitude: form.latitude, longitude: form.longitude }
        : {}),
      ...(form.bank ? { bank: form.bank } : {}),
      ...(form.rekening ? { rekening: form.rekening } : {}),
    },
  });
  const { address } = await getMyProfile();
  return Object.keys(address).every((key) => address[key] === form.address[key]);
}

export const updateLesson = (form) =>
  api("/tutor/lesson-formulir", {
    method: "PATCH",
    body: {
      course_mode: form.courseMode,
      description: form.description,
      qualification: form.qualification,
      learning_method: form.learningMethod,
      schedules: form.schedules,
    },
  });

export const updateExperience = ({ experience, organization }) =>
  api("/tutor/apply", { method: "POST", body: { experience, organization } });

export async function getTutorSummary() {
  const { data } = await api("/dashboard/tutor/summary");
  return data;
}

export async function getTutorDashboard() {
  const { data } = await api("/dashboard/tutor");
  return data;
}

// --- Belum ada endpoint-nya di backend ---

export const acceptLearningRequest = (id) =>
  api(`/tutor/requests/${id}/accept`, { method: "POST" });

export const rejectLearningRequest = (id) =>
  api(`/tutor/requests/${id}/reject`, { method: "POST" });

export const getStudentDetail = async (takenScheduleId) =>
  (await api(`/tutor/students/${takenScheduleId}`)).data;

export const getStudentAttendance = async (studentId) =>
  (await api(`/tutor/attendance/${studentId}`)).data;

export const saveSessionReport = (formData) =>
  api("/tutor/session-report", { method: "POST", body: formData });

export const sendMeetingLink = (studentId, scheduleId, meetingLink) =>
  api(`/tutor/meeting-link/${studentId}`, {
    method: "POST",
    body: { schedule_id: scheduleId, meeting_link: meetingLink },
  });
