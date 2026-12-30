import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { api, setUnauthorizedHandler } from "@/services/http";
import { fakeStorage } from "./setup";

const reply = (status, data) =>
  vi.fn().mockResolvedValue(new Response(JSON.stringify(data), { status }));

beforeEach(() => vi.stubGlobal("localStorage", fakeStorage({ auth_token: "abc" })));
afterEach(() => {
  vi.unstubAllGlobals();
  setUnauthorizedHandler(() => {});
});

describe("api", () => {
  it("mengirim token, JSON, dan membuang parameter kosong", async () => {
    vi.stubGlobal("fetch", reply(200, { ok: 1 }));
    await expect(
      api("/x", { method: "POST", body: { a: 1 }, params: { q: "b", kosong: "" } })
    ).resolves.toEqual({ ok: 1 });

    const [url, options] = fetch.mock.calls[0];
    expect(url).toMatch(/\/api\/x\?q=b$/);
    expect(options.headers.Authorization).toBe("Bearer abc");
    expect(options.body).toBe('{"a":1}');
  });

  it("membiarkan browser mengatur Content-Type untuk FormData", async () => {
    vi.stubGlobal("fetch", reply(200, {}));
    await api("/x", { method: "POST", body: new FormData() });
    expect(fetch.mock.calls[0][1].headers).not.toHaveProperty("Content-Type");
  });

  it("menampilkan pesan validasi pertama dari Laravel", async () => {
    vi.stubGlobal("fetch", reply(422, { message: "Invalid", errors: { email: ["Email wajib."] } }));
    await expect(api("/x")).rejects.toMatchObject({ status: 422, message: "Email wajib." });
  });

  it("tidak membocorkan detail error server", async () => {
    vi.stubGlobal("fetch", reply(500, { message: "SQLSTATE[42S22]" }));
    await expect(api("/x")).rejects.toThrow("Terjadi kesalahan di server");
  });

  it("memberi pesan jelas saat server tidak terjangkau", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(api("/x")).rejects.toThrow("Tidak dapat terhubung ke server");
  });

  it("menghapus sesi saat token ditolak", async () => {
    const onUnauthorized = vi.fn();
    setUnauthorizedHandler(onUnauthorized);
    vi.stubGlobal("fetch", reply(401, { message: "Unauthenticated." }));
    await expect(api("/x")).rejects.toMatchObject({ status: 401 });
    expect(localStorage.getItem("auth_token")).toBeNull();
    expect(onUnauthorized).toHaveBeenCalledOnce();
  });

  it("tidak menghapus sesi saat login gagal", async () => {
    vi.stubGlobal("localStorage", fakeStorage());
    const onUnauthorized = vi.fn();
    setUnauthorizedHandler(onUnauthorized);
    vi.stubGlobal("fetch", reply(401, { message: "Password salah" }));
    await expect(api("/login")).rejects.toThrow("Password salah");
    expect(onUnauthorized).not.toHaveBeenCalled();
  });
});
