<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope">
    <Navbar />

    <div class="lz-main-wrapper">
      <main class="flex-1 py-10 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
      
        <button
          @click="handleBack"
          type="button"
          class="flex items-center gap-2 text-[#5a6370] hover:text-[#0C447C] font-bold text-sm mb-6 transition-colors w-fit"
        >
          <ArrowLeft class="w-5 h-5" />
          <span>Kembali ke Profil</span>
        </button>

        <header class="mb-8">
          <h1 class="text-3xl md:text-4xl font-black text-[#1a2332] tracking-tight font-heading mb-2">
            Edit Profil
          </h1>
          <p class="text-sm font-medium text-[#5a6370]">
            Perbarui informasi data diri, sekolah, dan kontak wali.
          </p>
        </header>

        <div class="hifi-card p-6 md:p-10">
        
          <div v-if="isLoading" class="flex flex-col items-center justify-center py-20">
            <div class="animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"></div>
            <p class="mt-5 text-xs font-bold text-[#5a6370] uppercase tracking-widest">Memuat data...</p>
          </div>

          <form v-else @submit.prevent="handleSubmit" class="space-y-12">
          
            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#0C447C] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Foto Profil</h3>
              </div>
            
              <div class="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div class="relative shrink-0">
                  <img
                    :src="photoPreview || photoUrl('', form.namaLengkap)"
                    alt="Profile Photo"
                    class="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md bg-slate-100"
                  />
                  <button
                    @click="triggerPhotoUpload"
                    type="button"
                    class="absolute bottom-1 right-1 bg-[#1D9E75] hover:bg-[#0F6E56] text-white p-2.5 rounded-full shadow-lg transition-transform hover:scale-105"
                    title="Ubah Foto"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </button>
                  <input ref="photoInput" type="file" accept="image/*" @change="handlePhotoChange" class="hidden" />
                </div>
                <div class="text-center sm:text-left sm:mt-4">
                  <p class="text-sm font-bold text-[#1a2332] mb-1">Unggah Foto Baru</p>
                  <p class="text-xs font-medium text-[#5a6370]">Format yang didukung: JPG, PNG (Maks. 2MB)</p>
                </div>
              </div>
            </div>

            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#1D9E75] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Pribadi</h3>
              </div>
            
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="form-label">Nama Lengkap</label>
                  <input v-model="form.namaLengkap" type="text" required class="form-input" placeholder="Masukkan nama lengkap" />
                </div>
                <div>
                  <label class="form-label">Email</label>
                  <input v-model="form.email" type="email" required class="form-input" placeholder="Contoh: andi@gmail.com" />
                </div>
                <div>
                  <label class="form-label">Jenis Kelamin</label>
                  <select v-model="form.jenisKelamin" required class="form-input cursor-pointer">
                    <option value="">Pilih Jenis Kelamin</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label class="form-label">Tanggal Lahir</label>
                  <input v-model="form.tanggalLahir" type="date" required class="form-input cursor-pointer" />
                </div>
                <div>
                  <label class="form-label">No. Telepon</label>
                  <input v-model="form.phone" type="tel" required class="form-input" placeholder="Contoh: 081234567890" />
                </div>
                <div>
                  <label class="form-label">Agama</label>
                  <select v-model="form.agama" required class="form-input cursor-pointer">
                    <option value="">Pilih Agama</option>
                    <option value="Islam">Islam</option>
                    <option value="Kristen">Kristen</option>
                    <option value="Katolik">Katolik</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Buddha">Buddha</option>
                    <option value="Konghucu">Konghucu</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#EF9F27] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Alamat</h3>
              </div>
            
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label class="form-label">Provinsi</label>
                  <input v-model="form.alamat.provinsi" type="text" required class="form-input" placeholder="Contoh: Jawa Timur" />
                </div>
                <div>
                  <label class="form-label">Kota / Kabupaten</label>
                  <input v-model="form.alamat.kota" type="text" required class="form-input" placeholder="Contoh: Surabaya" />
                </div>
                <div>
                  <label class="form-label">Kecamatan</label>
                  <input v-model="form.alamat.kecamatan" type="text" required class="form-input" placeholder="Masukkan kecamatan" />
                </div>
                <div>
                  <label class="form-label">Desa / Kelurahan</label>
                  <input v-model="form.alamat.desa" type="text" required class="form-input" placeholder="Masukkan desa/kelurahan" />
                </div>
                <div class="sm:col-span-2">
                  <label class="form-label">Alamat Lengkap</label>
                  <textarea v-model="form.alamat.detail" required rows="3" class="form-input resize-none" placeholder="Nama jalan, nomor rumah, RT/RW..."></textarea>
                </div>
              </div>

              <div class="mt-8">
                <label class="form-label mb-3 flex items-center justify-between">
                  <span>Titik Lokasi Peta</span>
                  <span class="text-[10px] text-[#5a6370] font-medium normal-case tracking-normal">Opsional</span>
                </label>
              
                <div class="w-full h-80 bg-[#EEF2F7] rounded-xl overflow-hidden relative border border-black/10">
                  <iframe :src="mapEmbedUrl" width="100%" height="100%" style="border: 0" allowfullscreen="" loading="lazy" class="w-full h-full"></iframe>

                  <div v-if="form.latitude && form.longitude" class="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg border border-black/5">
                    <div class="flex items-center gap-4">
                      <div>
                        <p class="text-[10px] font-bold text-[#5a6370] uppercase tracking-wider mb-0.5">Koordinat Terpilih</p>
                        <p class="text-sm font-black text-[#1a2332]">Lat: {{ Number(form.latitude).toFixed(5) }}, Lng: {{ Number(form.longitude).toFixed(5) }}</p>
                      </div>
                      <button @click="clearLocation" type="button" class="text-red-500 hover:text-white hover:bg-red-500 p-2 rounded-lg transition-colors border border-red-500">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-5 mt-4">
                  <div>
                    <label class="form-label">Latitude</label>
                    <input v-model.number="form.latitude" type="number" step="0.000001" class="form-input" placeholder="-6.200000" />
                  </div>
                  <div>
                    <label class="form-label">Longitude</label>
                    <input v-model.number="form.longitude" type="number" step="0.000001" class="form-input" placeholder="106.816666" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#185FA5] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Sekolah</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="form-label">Asal Sekolah</label>
                  <input v-model="form.sekolah.asalSekolah" type="text" required class="form-input" placeholder="Contoh: SMA Negeri 1" />
                </div>
                <div>
                  <label class="form-label">Kelas</label>
                  <select v-model="form.sekolah.kelas" required class="form-input cursor-pointer">
                    <option value="">Pilih Kelas</option>
                    <optgroup label="SD">
                      <option value="Kelas 1">Kelas 1 SD</option>
                      <option value="Kelas 2">Kelas 2 SD</option>
                      <option value="Kelas 3">Kelas 3 SD</option>
                      <option value="Kelas 4">Kelas 4 SD</option>
                      <option value="Kelas 5">Kelas 5 SD</option>
                      <option value="Kelas 6">Kelas 6 SD</option>
                    </optgroup>
                    <optgroup label="SMP">
                      <option value="Kelas 7">Kelas 7 SMP</option>
                      <option value="Kelas 8">Kelas 8 SMP</option>
                      <option value="Kelas 9">Kelas 9 SMP</option>
                    </optgroup>
                    <optgroup label="SMA">
                      <option value="Kelas 10">Kelas 10 SMA</option>
                      <option value="Kelas 11">Kelas 11 SMA</option>
                      <option value="Kelas 12">Kelas 12 SMA</option>
                    </optgroup>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#D85A30] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Kontak Orang Tua / Wali</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="form-label">Nama Orangtua / Wali</label>
                  <input v-model="form.orangtua.nama" type="text" required class="form-input" placeholder="Masukkan nama wali" />
                </div>
                <div>
                  <label class="form-label">Nomor Telepon Wali</label>
                  <input v-model="form.orangtua.telepon" type="tel" required class="form-input" placeholder="Contoh: 0812..." />
                </div>
              </div>
            </div>

            <div class="pt-8 border-t border-black/5 flex flex-col-reverse sm:flex-row justify-end items-center gap-4">
              <button
                @click.prevent="handleBack"
                type="button"
                class="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-[#5a6370] hover:bg-[#EEF2F7] transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="!isFormValid || isSubmitting"
                class="w-full sm:w-auto bg-[#1D9E75] hover:bg-[#0F6E56] text-white px-10 py-3.5 rounded-xl font-black text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-[#1D9E75]/20 uppercase tracking-wider"
              >
                {{ isSubmitting ? "Menyimpan..." : "Simpan Perubahan" }}
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { ArrowLeft } from "lucide-vue-next";
import Navbar from "@/components/layout/navbar.vue";
import { refreshUser } from "@/services/authService";
import { getStudentProfile, updateStudentProfile } from "@/services/studentService";
import { confirmAction, notify } from "@/utils/dialog";
import { capitalize, formatGender, mapEmbedUrl as buildMapUrl, photoUrl } from "@/utils/format";

const router = useRouter();

const isSubmitting = ref(false);
const isLoading = ref(true);
const photoInput = ref(null);
const photoPreview = ref("");
const photoFile = ref(null);

const form = ref({
  namaLengkap: "",
  email: "",
  jenisKelamin: "",
  tanggalLahir: "",
  phone: "",
  agama: "",
  alamat: { provinsi: "", kota: "", kecamatan: "", desa: "", detail: "" },
  latitude: null,
  longitude: null,
  sekolah: { asalSekolah: "", kelas: "" },
  orangtua: { nama: "", telepon: "" },
});

const mapEmbedUrl = computed(() => {
  const { latitude, longitude, alamat } = form.value;
  const address = [alamat.detail, alamat.kota, alamat.provinsi].filter(Boolean).join(", ");
  return buildMapUrl({ latitude, longitude, address: address || "Indonesia" });
});

const isFormValid = computed(() => {
  const { alamat, sekolah, orangtua, latitude, longitude, ...personal } = form.value;
  return [personal, alamat, sekolah, orangtua]
    .flatMap(Object.values)
    .every((value) => String(value ?? "").trim() !== "");
});

const loadProfile = async () => {
  try {
    const data = await getStudentProfile();
    const grade = /\d+/.exec(data.class || "")?.[0];
    photoPreview.value = photoUrl(data.profile_photo_url, data.name);
    form.value = {
      namaLengkap: data.name || "",
      email: data.email || "",
      jenisKelamin: formatGender(data.gender),
      tanggalLahir: data.date_of_birth?.slice(0, 10) || "",
      phone: data.telephone_number || "",
      agama: capitalize(data.religion),
      alamat: {
        provinsi: data.province || "",
        kota: data.city || "",
        kecamatan: data.district || "",
        desa: data.subdistrict || "",
        detail: data.street || "",
      },
      latitude: data.latitude,
      longitude: data.longitude,
      sekolah: { asalSekolah: data.school || "", kelas: grade ? `Kelas ${grade}` : "" },
      orangtua: { nama: data.parent || "", telepon: data.parent_telephone_number || "" },
    };
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isLoading.value = false;
  }
};

const triggerPhotoUpload = () => photoInput.value?.click();

const handlePhotoChange = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    notify("Ukuran file terlalu besar. Maksimal 2MB.", "warning");
    return;
  }
  if (!file.type.startsWith("image/")) {
    notify("File harus berupa gambar (JPG/PNG).", "warning");
    return;
  }
  photoFile.value = file;
  photoPreview.value = URL.createObjectURL(file);
};

const clearLocation = () => {
  form.value.latitude = null;
  form.value.longitude = null;
};

const handleSubmit = async () => {
  if (!isFormValid.value) {
    notify("Mohon lengkapi semua kolom yang diwajibkan.", "warning");
    return;
  }
  isSubmitting.value = true;
  try {
    await updateStudentProfile(form.value, photoFile.value);
    await refreshUser();
    await notify("Profil berhasil diperbarui!", "success");
    router.push("/student/profile-student");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSubmitting.value = false;
  }
};

const handleBack = async () => {
  if (await confirmAction("Perubahan yang Anda ketik tidak akan disimpan.", "Batal Edit?")) {
    router.push("/student/profile-student");
  }
};

onMounted(loadProfile);
</script>

<style scoped>
/* COMPONENT: CARD */
.hifi-card {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid var(--border);
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
}

/* COMPONENT: FORM STYLES */
.form-label {
  display: block;
  font-size: 11px;
  color: #9ba3ab;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  font-weight: 800;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  background-color: #F4F7FB;
  border: 1.5px solid transparent;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  color: #1a2332;
  transition: all 0.2s;
}

.form-input::placeholder {
  color: #9ba3ab;
  font-weight: 500;
}

.form-input:focus {
  background-color: #ffffff;
  border-color: #1D9E75;
  box-shadow: 0 0 0 4px rgba(29, 158, 117, 0.1);
  outline: none;
}
</style>
