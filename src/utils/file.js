const PROOF_TYPES = ["image/jpeg", "image/png", "application/pdf"];
const MAX_PROOF_SIZE = 5 * 1024 * 1024;

/** @returns {string} pesan masalah, kosong jika file bisa dipakai */
export function validateProofFile(file) {
  if (!PROOF_TYPES.includes(file.type)) {
    return "Format file tidak didukung. Gunakan JPG, PNG, atau PDF.";
  }
  if (file.size > MAX_PROOF_SIZE) return "Ukuran file maksimal 5 MB.";
  return "";
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
