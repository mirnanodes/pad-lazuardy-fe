import { computed, watch } from "vue";

export const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const currentYear = new Date().getFullYear();
export const YEARS = Array.from({ length: 100 }, (_, i) => currentYear - i);

export function daysInMonth(month, year) {
  if (!month) return 31;
  return new Date(year || 2000, month, 0).getDate();
}

/** Pilihan tanggal menyesuaikan bulan dan tahun; tanggal yang tidak valid dikosongkan. */
export function useBirthDate(form) {
  const maxDay = computed(() =>
    daysInMonth(Number(form.value.tanggalLahir.bulan), Number(form.value.tanggalLahir.tahun))
  );
  watch(
    maxDay,
    (max) => {
      if (Number(form.value.tanggalLahir.hari) > max) form.value.tanggalLahir.hari = "";
    },
    { immediate: true }
  );
  return maxDay;
}
