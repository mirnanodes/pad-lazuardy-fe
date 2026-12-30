import { defineStore } from "pinia";

const emptyForm = () => ({
  namaLengkap: "",
  email: "",
  password: "",
  passwordConfirm: "",
  jenisKelamin: "",
  tanggalLahir: { hari: "", bulan: "", tahun: "" },
  nomorTelepon: "",
  agama: "",
  provinsi: "",
  kabupaten: "",
  kecamatan: "",
  kelurahan: "",
  alamat: "",
  location: null, // { lat, lng }
});

/** Isian pendaftaran disimpan agar tidak hilang saat halaman dimuat ulang, kecuali password. */
function defineRegisterStore(id, storageKey) {
  return defineStore(id, {
    state: () => ({ form: emptyForm() }),
    actions: {
      loadFromStorage() {
        try {
          const saved = JSON.parse(localStorage.getItem(storageKey)) || {};
          const { password, passwordConfirm } = this.form;
          this.form = { ...this.form, ...saved, password, passwordConfirm };
        } catch {
          localStorage.removeItem(storageKey);
        }
      },
      saveToStorage() {
        const { password, passwordConfirm, ...safe } = this.form;
        localStorage.setItem(storageKey, JSON.stringify(safe));
      },
      reset() {
        this.form = emptyForm();
        localStorage.removeItem(storageKey);
      },
    },
  });
}

export const useRegisterStore = defineRegisterStore("register", "register:form");
export const useRegisterTutorStore = defineRegisterStore("registerTutor", "register:tutor");
