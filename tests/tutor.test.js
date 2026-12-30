import { describe, expect, it } from "vitest";
import { filterTutors } from "@/utils/tutorFilter";
import { validateLesson, validatePersonal } from "@/utils/tutorForm";

describe("filterTutors", () => {
  const tutors = [
    { name: "Budi Santoso", subjects: ["Matematika"], levels: ["SMA"], mode: "online" },
    { name: "Siti Aminah", subjects: ["Fisika"], levels: ["SMP", "SMA"], mode: "offline" },
  ];
  const names = (filters) => filterTutors(tutors, filters).map((t) => t.name);

  it("menampilkan semua tutor tanpa filter", () => {
    expect(names({})).toHaveLength(2);
  });

  it("menggabungkan semua filter", () => {
    expect(names({ search: " budi " })).toEqual(["Budi Santoso"]);
    expect(names({ level: "SMA", subject: "Fisika" })).toEqual(["Siti Aminah"]);
    expect(names({ level: "SMP", mode: "online" })).toEqual([]);
  });
});

describe("validasi formulir tutor", () => {
  const personal = {
    name: "Budi",
    gender: "male",
    dateOfBirth: "1990-01-01",
    phone: "0812",
    religion: "islam",
    address: { province: "DIY", street: "Jl. A" },
    bank: "",
    rekening: "",
  };
  const lesson = {
    courseMode: "online",
    description: "Halo",
    learningMethod: "Diskusi",
    qualification: ["Olimpiade"],
    schedules: [{ day: "senin", time: "15:00" }],
  };

  it("menerima data lengkap", () => {
    expect(validatePersonal(personal)).toBe("");
    expect(validateLesson(lesson)).toBe("");
  });

  it("menolak alamat kosong dan rekening tanpa nama bank", () => {
    expect(validatePersonal({ ...personal, address: { province: " " } })).toMatch("alamat");
    expect(validatePersonal({ ...personal, rekening: "123" })).toMatch("bank");
  });

  it("menolak jadwal kosong, tidak lengkap, atau ganda", () => {
    const [slot] = lesson.schedules;
    expect(validateLesson({ ...lesson, schedules: [] })).toMatch("minimal satu jadwal");
    expect(validateLesson({ ...lesson, schedules: [{ day: "senin", time: "" }] })).toMatch("jam");
    expect(validateLesson({ ...lesson, schedules: [slot, { ...slot }] })).toMatch("sama");
  });
});
