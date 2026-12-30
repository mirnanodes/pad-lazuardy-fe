import { describe, expect, it } from "vitest";
import { resolveAccess } from "@/router/guards";

const page = (meta, fullPath = "/tujuan") => ({ meta, fullPath });
const login = (role, tutor_status) => ({ token: "t", user: { role, tutor_status } });
const guest = { token: null, user: null };

describe("resolveAccess", () => {
  it("membuka halaman publik untuk siapa saja", () => {
    expect(resolveAccess(page({}), guest)).toBe(true);
    expect(resolveAccess(page({}), login("student"))).toBe(true);
  });

  it("mengirim pengunjung ke login dan mengingat tujuannya", () => {
    expect(resolveAccess(page({ roles: ["admin"] }, "/admin/data-tutor?id=1"), guest)).toEqual({
      path: "/login",
      query: { redirect: "/admin/data-tutor?id=1" },
    });
  });

  it("menolak token tanpa data pengguna", () => {
    const result = resolveAccess(page({ roles: ["student"] }), { token: "t", user: null });
    expect(result.path).toBe("/login");
  });

  it("mengembalikan role yang salah ke halamannya sendiri", () => {
    const admin = page({ roles: ["admin"] });
    expect(resolveAccess(admin, login("student"))).toBe("/student/dashboard");
    expect(resolveAccess(admin, login("tutor", "active"))).toBe("/tutor/dashboard");
    expect(resolveAccess(admin, login("admin"))).toBe(true);
  });

  it("menahan tutor yang belum diverifikasi atau ditolak", () => {
    const active = page({ roles: ["tutor"], tutorStatus: "active" });
    expect(resolveAccess(active, login("tutor", "verify"))).toBe("/tutor/home-pending");
    expect(resolveAccess(active, login("tutor", "rejected"))).toBe("/tutor/rejected");
    expect(resolveAccess(active, login("tutor", "active"))).toBe(true);
  });

  it("tidak menampilkan halaman tunggu ke tutor aktif", () => {
    const waiting = page({ roles: ["tutor"], tutorStatus: "waiting" });
    expect(resolveAccess(waiting, login("tutor", "active"))).toBe("/tutor/dashboard");
    expect(resolveAccess(waiting, login("tutor", "verify"))).toBe(true);
  });

  it("menutup halaman login untuk pengguna yang sudah masuk", () => {
    const loginPage = page({ guestOnly: true });
    expect(resolveAccess(loginPage, login("admin"))).toBe("/admin/dashboard");
    expect(resolveAccess(loginPage, guest)).toBe(true);
  });
});
