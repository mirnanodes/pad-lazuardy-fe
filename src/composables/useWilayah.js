import { reactive, ref } from "vue";
import {
  getDistricts,
  getProvinces,
  getRegencies,
  getVillages,
} from "@/services/wilayahService";

const LEVELS = [
  { key: "province", list: "provinces", fetch: getProvinces },
  { key: "regency", list: "regencies", fetch: getRegencies },
  { key: "district", list: "districts", fetch: getDistricts },
  { key: "subdistrict", list: "villages", fetch: getVillages },
];

const sameName = (a, b) => a?.trim().toLowerCase() === b?.trim().toLowerCase();

/**
 * Pilihan wilayah bertingkat (provinsi sampai desa).
 * `onChange` menerima nama wilayah terpilih: { province, regency, district, subdistrict }.
 */
export function useWilayah(onChange) {
  const lists = reactive({ provinces: [], regencies: [], districts: [], villages: [] });
  const loading = reactive({ provinces: false, regencies: false, districts: false, villages: false });
  const selected = reactive({ province: "", regency: "", district: "", subdistrict: "" });
  const error = ref("");

  async function load(level, parentId) {
    const { list, fetch } = LEVELS[level];
    loading[list] = true;
    error.value = "";
    try {
      lists[list] = await fetch(parentId);
    } catch {
      error.value = "Gagal memuat data wilayah. Periksa koneksi internet Anda.";
    } finally {
      loading[list] = false;
    }
  }

  const nameAt = ({ key, list }) =>
    lists[list].find((item) => item.id === selected[key])?.name || "";

  async function select(level) {
    LEVELS.slice(level + 1).forEach(({ key, list }) => {
      selected[key] = "";
      lists[list] = [];
    });
    onChange(Object.fromEntries(LEVELS.map((l) => [l.key, nameAt(l)])));
    const id = selected[LEVELS[level].key];
    if (id && level < LEVELS.length - 1) await load(level + 1, id);
  }

  /** Muat provinsi, lalu pilih wilayah yang namanya sudah tersimpan. */
  async function init(names = {}) {
    await load(0);
    for (const [level, { key, list }] of LEVELS.entries()) {
      const match = lists[list].find((item) => sameName(item.name, names[key]));
      if (!match) return;
      selected[key] = match.id;
      if (level < LEVELS.length - 1) await load(level + 1, match.id);
    }
  }

  return { lists, loading, selected, error, select, init };
}
