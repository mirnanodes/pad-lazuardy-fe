import { api } from "./http";
import { capitalize, formatTime, photoUrl } from "@/utils/format";

const DAY_INDEX = { minggu: 0, senin: 1, selasa: 2, rabu: 3, kamis: 4, jumat: 5, sabtu: 6 };
const RATING_SCORE = { "sangat baik": 5, baik: 4, cukup: 3, buruk: 2, "sangat buruk": 1 };

async function fetchAllPages(path, params, lastPageKey) {
  const first = await api(path, { params: { ...params, page: 1 } });
  const lastPage = first.pagination?.[lastPageKey] || 1;
  const rest = await Promise.all(
    Array.from({ length: lastPage - 1 }, (_, i) => api(path, { params: { ...params, page: i + 2 } }))
  );
  return [first, ...rest].flatMap((page) => page.data);
}

/** Jenjang ada di akhir nama mapel, misalnya "Matematika SMP". */
export const levelsOf = (subjects) => [
  ...new Set(subjects.map((name) => /\b(SD|SMP|SMA)\b/.exec(name)?.[1]).filter(Boolean)),
];

export function toTutorCard(tutor) {
  const subjects = (tutor.subjects || []).map((s) => s.subject_name);
  return {
    id: tutor.tutor_id,
    name: tutor.tutor_name,
    photo: photoUrl(tutor.tutor_photo, tutor.tutor_name),
    subjects,
    subject: subjects.join(", ") || "-",
    levels: levelsOf(subjects),
    mode: tutor.course_mode,
    price: tutor.price,
    bio: tutor.description || "",
  };
}

export async function getRecommendedTutors() {
  const { data } = await api("/dashboard/student/recommended-tutors");
  return data.map(toTutorCard);
}

/** Semua tutor aktif. Rating hanya tersedia di endpoint pencarian, jadi digabung. */
export async function getTutors() {
  const [tutors, rated] = await Promise.all([
    fetchAllPages("/dashboard/student/recommended-tutors", {}, "last_page"),
    fetchAllPages("/find-tutor", { radius: 20000 }, "total_pages").catch(() => []),
  ]);
  const ratings = new Map(rated.map((t) => [t.user_id, t.rating]));
  return tutors.map((tutor) => ({
    ...toTutorCard(tutor),
    rating: ratings.get(tutor.tutor_id)?.average ?? 0,
    reviews: ratings.get(tutor.tutor_id)?.count ?? 0,
  }));
}

const averageScore = (reviews, key) => {
  const scores = reviews.map((r) => RATING_SCORE[r.rating?.[key]]).filter(Boolean);
  return scores.length ? scores.reduce((sum, n) => sum + n, 0) / scores.length : 0;
};

export function toTutorProfile(data) {
  const subjects = (data.subjects || []).map((s) => s.name);
  const reviews = data.reviews?.data || [];
  return {
    id: data.user_id,
    name: data.name,
    photo: photoUrl(data.profile_photo_url, data.name),
    gender: data.gender,
    phone: data.telephone_number,
    location: data.location || {},
    subjects,
    levels: levelsOf(subjects),
    price: data.tutor_info?.price || 0,
    status: data.tutor_info?.status,
    badge: data.tutor_info?.badge,
    description: data.tutor_info?.description || "",
    learningMethod: data.teaching_method?.description || "",
    courseMode: data.teaching_method?.course_mode || "",
    experience: data.qualification?.experience || "",
    qualification: data.qualification?.specialization || [],
    education: (data.qualification?.education || []).map((edu) => ({
      title: [edu.degree, edu.major].filter(Boolean).join(" ") || edu.title || "-",
      org: edu.university || edu.institution || edu.org || "-",
      period: edu.year || edu.period || "",
    })),
    schedules: (data.available_schedules?.schedules || []).map((s) => ({
      day: s.day,
      dayIndex: DAY_INDEX[s.day],
      dayName: capitalize(s.day),
      slots: s.time_slots
        .map((slot) => ({
          scheduleId: slot.schedule_id,
          time: formatTime(slot.time),
          booked: slot.upcoming_bookings > 0,
        }))
        .sort((a, b) => a.time.localeCompare(b.time)),
    })),
    rating: data.rating?.average || 0,
    reviewCount: data.rating?.count || 0,
    ratings: {
      persiapan: averageScore(reviews, "benefit"),
      kejelasan: averageScore(reviews, "quality"),
      dukungan: averageScore(reviews, "delivery"),
      progres: averageScore(reviews, "attitude"),
    },
    reviews: reviews.map((r) => ({
      id: r.id,
      name: r.reviewer?.name || "Siswa",
      photo: photoUrl(r.reviewer?.photo_url, r.reviewer?.name),
      date: r.date,
      rating: Number(r.rating?.stars) || 0,
      comment: r.review_text || "-",
    })),
  };
}

export async function getTutorProfile(id) {
  const { data } = await api(`/tutor-profile/${id}`);
  return toTutorProfile(data);
}
