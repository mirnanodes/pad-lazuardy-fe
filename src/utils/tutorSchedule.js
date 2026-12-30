import { formatDateWithDay, formatTime, parseDateOnly, photoUrl, toDateKey } from "./format";

const FIRST_HOUR = 7;
const LAST_HOUR = 20;

const STATUS_LABELS = {
  completed: "selesai",
  active: "belum",
  expired: "terlewat",
  cancelled: "dibatalkan",
};

/** Ajuan aktif yang belum diterima tutor dan tanggalnya belum lewat. */
export function pendingRequests(schedules = [], now = new Date()) {
  const today = toDateKey(now);
  return schedules
    .filter((s) => {
      const date = parseDateOnly(s.date);
      return s.status === "active" && !s.is_accepted && date && toDateKey(date) >= today;
    })
    .map((s) => ({
      id: s.id,
      name: s.student_name || "-",
      photo: photoUrl(s.student_photo, s.student_name),
      subject: s.subject_name || "-",
      schedule: formatDateWithDay(s.date),
      time: formatTime(s.schedule_time),
      phone: s.student_phone || "",
    }));
}

/** Jam 07.00–20.00 pada satu hari, ditambah jam lain yang ternyata punya sesi. */
export function daySchedule(schedules = [], dateKey) {
  const slots = new Map();
  for (let hour = FIRST_HOUR; hour <= LAST_HOUR; hour++) {
    slots.set(`${String(hour).padStart(2, "0")}:00`, null);
  }
  for (const s of schedules) {
    const date = parseDateOnly(s.date);
    if (!s.is_accepted || !date || toDateKey(date) !== dateKey) continue;
    slots.set(formatTime(s.schedule_time), {
      student: s.student_name || "-",
      subject: s.subject_name || "-",
      status: STATUS_LABELS[s.status] || "belum",
    });
  }
  return [...slots]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([time, session]) => ({ time, session }));
}
