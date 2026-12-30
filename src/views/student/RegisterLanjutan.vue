<template>
  <location-permission
    v-model="showLocationmodal"
    @granted="handleGranted"
    @denied="handleDenied"
  />
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
    <div class="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 w-full max-w-3xl border border-gray-100">
      
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-gray-800">Lengkapi Data Diri</h1>
        <p class="text-gray-500 mt-2">Tinggal selangkah lagi untuk menyelesaikan pendaftaran.</p>
      </div>

      <div class="space-y-8">
        <div class="bg-white rounded-xl">
          <h2 class="text-lg font-semibold text-[#41a6c2] mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <span class="bg-[#41a6c2]/10 p-1.5 rounded-lg"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></span>
            Data Pribadi
          </h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap</label>
              <input
                v-model="baseForm.namaLengkap"
                type="text"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors"
                placeholder="Sesuai kartu identitas"
              />
            </div>

            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Nomor Telepon / WhatsApp</label>
              <input
                v-model="baseForm.nomorTelepon"
                type="tel"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors"
                placeholder="+62 812..."
              />
            </div>

            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Jenis Kelamin</label>
              <select
                v-model="baseForm.jenisKelamin"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors bg-white"
              >
                <option value="">Pilih Jenis Kelamin</option>
                <option value="male">Laki-laki</option>
                <option value="female">Perempuan</option>
              </select>
            </div>

            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Agama</label>
              <select
                v-model="baseForm.agama"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors bg-white"
              >
                <option value="">Pilih Agama</option>
                <option value="islam">Islam</option>
                <option value="kristen">Kristen</option>
                <option value="katolik">Katolik</option>
                <option value="hindu">Hindu</option>
                <option value="buddha">Buddha</option>
                <option value="konghucu">Konghucu</option>
              </select>
            </div>

            <div class="form-group md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Tanggal Lahir</label>
              <div class="grid grid-cols-3 gap-3">
                <select v-model.number="baseForm.tanggalLahir.hari" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] bg-white">
                  <option :value="''">Tanggal</option>
                  <option v-for="d in daysInmonth" :key="d" :value="d">{{ d }}</option>
                </select>
                <select v-model.number="baseForm.tanggalLahir.bulan" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] bg-white">
                  <option :value="''">Bulan</option>
                  <option v-for="(m, i) in months" :key="i" :value="i + 1">{{ m }}</option>
                </select>
                <select v-model.number="baseForm.tanggalLahir.tahun" class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] bg-white">
                  <option :value="''">Tahun</option>
                  <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl">
          <h2 class="text-lg font-semibold text-[#41a6c2] mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <span class="bg-[#41a6c2]/10 p-1.5 rounded-lg"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z"></path><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path></svg></span>
            Sekolah & Wali
          </h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Asal Sekolah</label>
              <input
                v-model="form.asalSekolah"
                type="text"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors"
                placeholder="Nama sekolah"
              />
            </div>
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Kelas</label>
              <select
                v-model="form.kelas"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors bg-white"
              >
                <option value="">Pilih Kelas</option>
                <option value="1">Kelas 1 SD</option>
                <option value="2">Kelas 2 SD</option>
                <option value="3">Kelas 3 SD</option>
                <option value="4">Kelas 4 SD</option>
                <option value="5">Kelas 5 SD</option>
                <option value="6">Kelas 6 SD</option>
                <option value="7">Kelas 7 SMP</option>
                <option value="8">Kelas 8 SMP</option>
                <option value="9">Kelas 9 SMP</option>
                <option value="10">Kelas 10 SMA</option>
                <option value="11">Kelas 11 SMA</option>
                <option value="12">Kelas 12 SMA</option>
              </select>
            </div>
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Kurikulum</label>
              <select
                v-model="form.kurikulum"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors bg-white"
              >
                <option value="">Pilih Kurikulum</option>
                <option value="1">KTSP 2013</option> <option value="2">Merdeka</option>   </select>
            </div>
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Nama Orangtua / Wali</label>
              <input
                v-model="form.namaOrangtua"
                type="text"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors"
                placeholder="Nama lengkap wali"
              />
            </div>
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Nomor Telepon Wali</label>
              <input
                v-model="form.nomorTeleponOrangtua"
                type="tel"
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors"
                placeholder="+62 8..."
              />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl">
          <h2 class="text-lg font-semibold text-[#41a6c2] mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <span class="bg-[#41a6c2]/10 p-1.5 rounded-lg"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></span>
            Domisili & Alamat
          </h2>
          
          <div class="space-y-4">
            <wilayah-dropdown />
            
            <div class="form-group">
              <label class="block text-sm font-medium text-gray-700 mb-1.5">Alamat Lengkap</label>
              <textarea
                v-model="baseForm.alamat"
                rows="3"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-colors resize-none"
                placeholder="Alamat akan terisi otomatis jika izin lokasi diberikan, atau ketik manual jalan, nomor rumah, RT/RW..."
              ></textarea>
            </div>
          </div>
        </div>

        <div v-if="err" class="rounded-xl border border-red-200 bg-red-50 text-red-600 px-4 py-3 text-sm flex items-center gap-2">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          {{ err }}
        </div>

        <div class="flex gap-4 pt-4 mt-6 border-t border-gray-100">
          <button @click="handleBack" class="px-6 py-3 border-2 border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50 rounded-xl font-medium transition-all w-1/3">
            Kembali
          </button>
          <button @click="handleSubmit" :disabled="loading" class="px-6 py-3 bg-[#41a6c2] text-white hover:bg-[#2e8694] rounded-xl font-medium transition-all w-2/3 shadow-lg shadow-[#41a6c2]/30 disabled:opacity-60 disabled:cursor-not-allowed">
            {{ loading ? "Menyimpan Data..." : "Selesaikan Pendaftaran" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import WilayahDropdown from "@/components/WilayahDropdown.vue";
import LocationPermission from "@/components/LocationPermission.vue";
import { registerStudent } from "@/services/registerService";
import { useRegisterStore } from "@/stores/registerStore";
import { MONTHS as months, YEARS as years, useBirthDate } from "@/composables/useBirthDate";
import { confirmAction, notify } from "@/utils/dialog";

const router = useRouter();

const err = ref("");
const loading = ref(false);
const showLocationmodal = ref(true);

const form = ref({
  asalSekolah: "",
  kelas: "",
  kurikulum: "",
  namaOrangtua: "",
  nomorTeleponOrangtua: "",
});

const register = useRegisterStore();
const { form: baseForm } = storeToRefs(register);
const daysInmonth = useBirthDate(baseForm);

onMounted(() => {
  register.loadFromStorage();
  if (!baseForm.value.password) router.replace("/student/register");
});
watch(baseForm, () => register.saveToStorage(), { deep: true });

async function handleGranted(location) {
  baseForm.value.location = location;
  showLocationmodal.value = false;
  try {
    const { lat, lng } = location;
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
    );
    const { display_name: address } = await response.json();
    if (address && !baseForm.value.alamat) baseForm.value.alamat = address;
  } catch {
    // Alamat tetap bisa diisi manual
  }
}

const handleDenied = () => {
  showLocationmodal.value = false;
};

const isComplete = computed(() => {
  const { tanggalLahir, location, ...fields } = baseForm.value;
  return [...Object.values(form.value), ...Object.values(fields), ...Object.values(tanggalLahir)].every(
    (value) => String(value ?? "").trim() !== ""
  );
});

const handleBack = async () => {
  if (await confirmAction("Anda akan kembali ke langkah sebelumnya.", "Batalkan Pendaftaran?")) {
    router.push("/student/register");
  }
};

const handleSubmit = async () => {
  if (!isComplete.value) {
    err.value = "Harap lengkapi semua data form (Data Pribadi, Sekolah, dan Alamat).";
    return;
  }
  loading.value = true;
  err.value = "";
  try {
    await registerStudent(baseForm.value, form.value);
    register.reset();
    await notify("Registrasi berhasil! Selamat datang.", "success");
    router.push("/student/dashboard");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    loading.value = false;
  }
};
</script>