import { formatDate, toDateKey } from "./format";

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Senin pada minggu yang sama, pukul 00.00. */
export function startOfWeek(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return addDays(start, -((start.getDay() + 6) % 7));
}

/**
 * Tujuh hari mulai `weekStart` beserta slot tutor yang masih bisa dipilih.
 * Slot yang sudah lewat atau sudah dibooking tidak ditampilkan.
 */
export function buildWeek(weekStart, schedules, now = new Date()) {
  const todayKey = toDateKey(now);
  const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(weekStart, i);
    const key = toDateKey(date);
    const slots = schedules
      .filter((schedule) => schedule.dayIndex === date.getDay())
      .flatMap((schedule) => schedule.slots);
    const isPast = (slot) => key < todayKey || (key === todayKey && slot.time <= currentTime);

    return {
      date: key,
      dayName: formatDate(date, { weekday: "short" }),
      dayNum: date.getDate(),
      fullDate: formatDate(date, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      isToday: key === todayKey,
      hasBookings: slots.some((slot) => slot.booked),
      availableSlots: slots.filter((slot) => !slot.booked && !isPast(slot)),
    };
  });
}
