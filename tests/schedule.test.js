import { describe, expect, it } from "vitest";
import { splitSchedules } from "@/utils/schedule";
import { daySchedule, pendingRequests } from "@/utils/tutorSchedule";
import { buildWeek, startOfWeek } from "@/utils/week";

const now = new Date(2026, 5, 10, 14, 30); // Rabu, 10 Juni 2026 pukul 14.30

describe("splitSchedules", () => {
  it("memisahkan jadwal mendatang dan riwayat dengan urutan yang benar", () => {
    const { upcoming, history } = splitSchedules(
      [
        { id: 1, date: "2026-06-20", status: "active" },
        { id: 2, date: "2026-06-10", status: "active" },
        { id: 3, date: "2026-06-01", status: "active" },
        { id: 4, date: "2026-06-15", status: "cancelled" },
        { id: 5, date: null, status: "active" },
      ],
      now
    );
    expect(upcoming.map((s) => s.id)).toEqual([2, 1]);
    expect(history.map((s) => s.id)).toEqual([4, 3]);
  });
});

describe("buildWeek", () => {
  const slot = (time, booked = false) => ({ time, booked });

  it("memulai minggu dari Senin, termasuk saat hari Minggu", () => {
    expect(startOfWeek(now).getDate()).toBe(8);
    expect(startOfWeek(new Date(2026, 5, 14)).getDate()).toBe(8);
  });

  it("menyembunyikan slot yang lewat atau sudah dibooking", () => {
    const week = buildWeek(
      startOfWeek(now),
      [
        { dayIndex: 1, slots: [slot("16:00")] },
        { dayIndex: 3, slots: [slot("14:00"), slot("15:00"), slot("16:00", true)] },
      ],
      now
    );
    expect(week).toHaveLength(7);
    expect(week[0].availableSlots).toEqual([]);
    expect(week[2]).toMatchObject({ date: "2026-06-10", isToday: true, hasBookings: true });
    expect(week[2].availableSlots.map((s) => s.time)).toEqual(["15:00"]);
  });
});

describe("jadwal tutor", () => {
  const session = { date: "2026-06-10", schedule_time: "15:00:00", status: "active" };

  it("hanya menampilkan ajuan aktif yang belum diterima dan belum lewat", () => {
    const requests = pendingRequests(
      [
        { ...session, id: 1 },
        { ...session, id: 2, is_accepted: true },
        { ...session, id: 3, date: "2026-06-09" },
        { ...session, id: 4, status: "cancelled" },
      ],
      now
    );
    expect(requests.map((r) => r.id)).toEqual([1]);
  });

  it("menaruh sesi pada jamnya dan menambah jam di luar 07.00-20.00", () => {
    const rows = daySchedule(
      [
        { ...session, is_accepted: true, student_name: "Andi" },
        { ...session, is_accepted: true, schedule_time: "21:30:00", student_name: "Budi" },
      ],
      "2026-06-10"
    );
    expect(rows).toHaveLength(15);
    expect(rows.find((r) => r.time === "15:00").session.student).toBe("Andi");
    expect(rows.at(-1)).toMatchObject({ time: "21:30", session: { student: "Budi" } });
  });
});
