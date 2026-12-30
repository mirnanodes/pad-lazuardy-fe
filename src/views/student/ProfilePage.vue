<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    
    <div class="relative z-50">
      <Navbar />
    </div>

    <div class="lz-main-wrapper flex flex-col flex-1">
      
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        
        <button
          @click="handleBack"
          type="button"
          class="flex items-center gap-2 text-[#5a6370] hover:text-[#0C447C] font-bold text-sm mb-6 transition-colors w-fit"
        >
          <ArrowLeft class="w-5 h-5" />
          <span>Kembali ke Dashboard</span>
        </button>

        <div v-if="isLoading" class="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-black/5 shadow-sm">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"></div>
          <p class="mt-5 text-xs font-bold text-[#5a6370] uppercase tracking-widest">Memuat Profil...</p>
        </div>

        <div v-else-if="errorMessage" class="flex flex-col items-center py-24 bg-white rounded-2xl border border-black/5 shadow-sm text-center">
          <p class="text-sm font-medium text-[#5a6370] mb-5">{{ errorMessage }}</p>
          <button @click="loadProfile" class="px-6 py-2.5 bg-[#0C447C] text-white text-sm font-bold rounded-xl">Coba Lagi</button>
        </div>

        <div v-else class="space-y-6">
          <div class="bg-[#0C447C] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-8 relative overflow-hidden shadow-sm">
            <div class="absolute right-[-20px] bottom-[-40px] w-40 h-40 bg-[#1D9E75]/20 rounded-full blur-2xl"></div>
            <div class="absolute top-[-20px] left-[30%] w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
            
            <img
              :src="student.photoUrl"
              class="w-24 h-24 md:w-28 md:h-28 rounded-full border-[3px] border-white/20 object-cover relative z-10 shadow-lg bg-slate-200"
              alt="Profile Photo"
            />
            
            <div class="flex-1 text-center md:text-left relative z-10">
              <h2 class="text-3xl font-black text-white font-heading tracking-tight">{{ student.namaLengkap || 'Nama Pengguna' }}</h2>
              <p class="text-white/60 text-sm mt-1 font-medium">{{ student.email || 'Email belum diatur' }}</p>
              <div class="flex items-center justify-center md:justify-start gap-2.5 mt-4">
                <span class="bg-white/10 px-3.5 py-1.5 rounded-lg text-[11px] text-white/90 font-bold uppercase tracking-wider">Siswa</span>
                <span class="bg-[#1D9E75] px-3.5 py-1.5 rounded-lg text-[11px] text-white font-bold uppercase tracking-wider shadow-sm">Akun Aktif</span>
              </div>
            </div>
            
            <div class="w-full md:w-auto mt-2 md:mt-0 relative z-10">
              <button
                @click="editProfile"
                class="w-full md:w-auto bg-white text-[#0C447C] px-8 py-3.5 rounded-xl font-black text-sm hover:bg-gray-100 transition-colors shadow-md uppercase tracking-wider"
              >
                Edit Profil
              </button>
            </div>
          </div>

          <div class="hifi-card p-6 md:p-10">
            
            <div class="mb-10">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#1D9E75] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Pribadi</h3>
              </div>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div class="field-box">
                  <p class="field-label">Nama Lengkap</p>
                  <p class="field-val">{{ student.namaLengkap || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Email</p>
                  <p class="field-val">{{ student.email || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Jenis Kelamin</p>
                  <p class="field-val">{{ student.jenisKelamin || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Tanggal Lahir</p>
                  <p class="field-val">{{ student.tanggalLahir || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">No. Telepon</p>
                  <p class="field-val">{{ student.phone || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Agama</p>
                  <p class="field-val">{{ student.agama || '-' }}</p>
                </div>
              </div>
            </div>

            <div class="mb-10">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#EF9F27] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Alamat</h3>
              </div>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div class="field-box">
                  <p class="field-label">Provinsi</p>
                  <p class="field-val">{{ student.alamat.provinsi || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Kota / Kabupaten</p>
                  <p class="field-val">{{ student.alamat.kota || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Kecamatan</p>
                  <p class="field-val">{{ student.alamat.kecamatan || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Desa / Kelurahan</p>
                  <p class="field-val">{{ student.alamat.desa || '-' }}</p>
                </div>
              </div>
              
              <div class="field-box mb-6">
                <p class="field-label">Alamat Lengkap</p>
                <p class="field-val">{{ student.alamat.detail || '-' }}</p>
              </div>

              <div class="w-full h-72 bg-[#EEF2F7] rounded-xl overflow-hidden relative border border-black/5 shadow-inner">
                <iframe
                  v-if="mapEmbedUrl"
                  :src="mapEmbedUrl"
                  width="100%" height="100%" style="border: 0" allowfullscreen="" loading="lazy"
                  class="w-full h-full"
                ></iframe>
                <div v-else class="flex flex-col items-center justify-center h-full text-[#9ba3ab]">
                  <svg class="w-10 h-10 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <p class="text-sm font-bold font-heading text-[#5a6370]">Lokasi Peta Belum Tersedia</p>
                  <p class="text-xs mt-1 font-medium">Alamat belum diisi atau tidak valid</p>
                </div>
              </div>
            </div>

            <div class="mb-10">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#185FA5] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Detail Sekolah</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="field-box">
                  <p class="field-label">Asal Sekolah</p>
                  <p class="field-val">{{ student.sekolah.asalSekolah || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Kelas</p>
                  <p class="field-val">{{ student.sekolah.kelas || '-' }}</p>
                </div>
              </div>
            </div>

            <div>
              <div class="flex items-center gap-3 mb-6">
                <div class="w-1.5 h-6 bg-[#D85A30] rounded-full"></div>
                <h3 class="text-xl font-black text-[#1a2332] font-heading">Kontak Orang Tua / Wali</h3>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="field-box">
                  <p class="field-label">Nama Orangtua / Wali</p>
                  <p class="field-val">{{ student.orangtua.nama || '-' }}</p>
                </div>
                <div class="field-box">
                  <p class="field-label">Nomor Telepon Wali</p>
                  <p class="field-val">{{ student.orangtua.telepon || '-' }}</p>
                </div>
              </div>
            </div>

            <div class="border-t border-black/5 mt-10 pt-8 flex justify-end">
              <button
                @click="logout"
                type="button"
                class="w-full sm:w-auto border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-xl text-sm font-bold transition-colors uppercase tracking-wider shadow-sm"
              >
                Logout
              </button>
            </div>

          </div>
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
import { logout as endSession } from "@/services/authService";
import { getStudentProfile } from "@/services/studentService";
import {
  capitalize,
  formatClass,
  formatDate,
  formatGender,
  mapEmbedUrl as buildMapUrl,
  photoUrl,
} from "@/utils/format";

const router = useRouter();

const isLoading = ref(true);
const errorMessage = ref("");
const student = ref({ alamat: {}, sekolah: {}, orangtua: {} });

const mapEmbedUrl = computed(() => {
  const { latitude, longitude, alamat } = student.value;
  const address = [alamat.detail, alamat.kota, alamat.provinsi].filter(Boolean).join(", ");
  return buildMapUrl({ latitude, longitude, address });
});

const loadProfile = async () => {
  isLoading.value = true;
  errorMessage.value = "";
  try {
    const data = await getStudentProfile();
    student.value = {
      photoUrl: photoUrl(data.profile_photo_url, data.name),
      namaLengkap: data.name,
      email: data.email,
      jenisKelamin: formatGender(data.gender),
      tanggalLahir: formatDate(data.date_of_birth),
      phone: data.telephone_number,
      agama: capitalize(data.religion),
      alamat: {
        provinsi: data.province,
        kota: data.city,
        kecamatan: data.district,
        desa: data.subdistrict,
        detail: data.street,
      },
      latitude: data.latitude,
      longitude: data.longitude,
      sekolah: { asalSekolah: data.school, kelas: formatClass(data.class) },
      orangtua: { nama: data.parent, telepon: data.parent_telephone_number },
    };
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

const editProfile = () => router.push("/student/edit-profile");
const handleBack = () => router.push("/student/dashboard");
const logout = async () => {
  await endSession();
  router.push("/login");
};

onMounted(loadProfile);
</script>

<style scoped>
/* COMPONENT: FIELD BOX */
.field-box {
  background: #F4F7FB;
  border-radius: 12px;
  padding: 16px 20px;
}
.field-label {
  font-size: 11px;
  color: #9ba3ab;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  font-weight: 800;
}
.field-val {
  font-size: 15px;
  font-weight: 700;
  color: #1a2332;
}
</style>
