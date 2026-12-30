import { formatDateWithDay, formatTime, parseDateOnly } from "./format";

const FINISHED = ["completed", "cancelled", "expired"];

const byDate = (a, b) => parseDateOnly(a.date) - parseDateOnly(b.date);

const toCard = (schedule) => ({
  id: schedule.id,
  subject: schedule.subject_name || "Mata Pelajaran",
  tutor: schedule.tutor_name || "Tutor",
  tutorId: schedule.tutor_id,
  date: formatDateWithDay(schedule.date),
  time: formatTime(schedule.schedule_time),
  status: schedule.status,
});

/** Pisahkan jadwal mendatang (terdekat dulu) dan riwayat (terbaru dulu). */
export function splitSchedules(schedules, now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isUpcoming = (s) =>
    !FINISHED.includes(s.status) && parseDateOnly(s.date) >= today;
  const sorted = schedules.filter((s) => parseDateOnly(s.date)).sort(byDate);
  return {
    upcoming: sorted.filter(isUpcoming).map(toCard),
    history: sorted.filter((s) => !isUpcoming(s)).reverse().map(toCard),
  };
}
