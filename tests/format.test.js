import { describe, expect, it } from "vitest";
import {
  formatClass,
  formatDate,
  formatGender,
  formatRupiah,
  mapEmbedUrl,
  parseAddress,
  storageUrl,
  toDateKey,
  whatsappUrl,
} from "@/utils/format";

describe("format", () => {
  it("menulis rupiah tanpa desimal", () => {
    expect(formatRupiah("712500.00").replace(/\s/g, " ")).toBe("Rp 712.500");
    expect(formatRupiah(null).replace(/\s/g, " ")).toBe("Rp 0");
  });

  it("tidak menggeser tanggal karena zona waktu", () => {
    expect(formatDate("2007-05-15T00:00:00.000000Z")).toBe("15 Mei 2007");
    expect(formatDate("")).toBe("-");
    expect(toDateKey(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
  });

  it("menyeragamkan jenis kelamin dan kelas", () => {
    expect(formatGender("pria")).toBe("Laki-laki");
    expect(formatGender("female")).toBe("Perempuan");
    expect(formatClass("7")).toBe("Kelas 7 SMP");
    expect(formatClass("Umum")).toBe("Umum");
  });

  it("membaca alamat berupa objek, JSON, JSON ganda, atau teks", () => {
    const address = { city: "Sleman" };
    expect(parseAddress(address)).toEqual(address);
    expect(parseAddress(JSON.stringify(address))).toEqual(address);
    expect(parseAddress(JSON.stringify(JSON.stringify(address)))).toEqual(address);
    expect(parseAddress("Jl. Kaliurang")).toEqual({ street: "Jl. Kaliurang" });
    expect(parseAddress(null)).toEqual({});
  });

  it("membuat URL file, peta, dan WhatsApp", () => {
    expect(storageUrl("/storage/foto/a.jpg")).toMatch(/\/storage\/foto\/a\.jpg$/);
    expect(storageUrl("https://cdn.test/a.jpg")).toBe("https://cdn.test/a.jpg");
    expect(storageUrl("N/A")).toBe("");
    expect(mapEmbedUrl({ latitude: "-7.7", longitude: "110.3" })).toContain("q=-7.7,110.3");
    expect(mapEmbedUrl({})).toBeNull();
    expect(whatsappUrl("0812-3456-7890")).toBe("https://wa.me/6281234567890");
    expect(whatsappUrl("")).toBe("");
  });
});
