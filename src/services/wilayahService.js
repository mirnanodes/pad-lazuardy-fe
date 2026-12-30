const BASE = "https://www.emsifa.com/api-wilayah-indonesia/api";

async function getJson(path) {
  const response = await fetch(`${BASE}/${path}.json`);
  if (!response.ok) throw new Error("Gagal memuat data wilayah.");
  return response.json();
}

export const getProvinces = () => getJson("provinces");
export const getRegencies = (provinceId) => getJson(`regencies/${provinceId}`);
export const getDistricts = (regencyId) => getJson(`districts/${regencyId}`);
export const getVillages = (districtId) => getJson(`villages/${districtId}`);
