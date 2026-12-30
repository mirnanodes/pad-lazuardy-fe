import { useModalStore } from "@/stores/modalStore";

const TITLES = { success: "Berhasil", error: "Gagal", warning: "Perhatian", info: "Info" };

/** Pengganti alert(): pakai modal aplikasi, bisa di-await sampai ditutup. */
export const notify = (message, status = "info") =>
  useModalStore().showAlert(TITLES[status], message, status);

/** Pengganti confirm(): resolve true jika pengguna melanjutkan. */
export const confirmAction = (message, title = "Konfirmasi") =>
  useModalStore().showConfirm(title, message, "warning");
