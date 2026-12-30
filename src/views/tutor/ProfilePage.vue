<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    <div class="relative z-50">
      <NavbarTutor />
    </div>

    <div class="flex flex-col flex-1">
      <!-- Back Button - Pojok Kiri Atas -->
      <div class="bg-[#1D9E75] text-white py-12 px-6">
        <div class="max-w-4xl mx-auto">
          <div class="flex items-center space-x-4">
            <button
              @click="handleBack"
              class="hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <ArrowLeft class="w-6 h-6 text-white" />
            </button>
            <h1 class="text-3xl md:text-4xl font-black text-white tracking-tight font-heading">Profil Saya</h1>
          </div>
        </div>
      </div>

      <!-- Header -->
      <div class="flex justify-center -mt-12 mb-6">
        <div
          class="w-32 h-32 rounded-full border-4 border-white overflow-hidden bg-gray-200"
        >
          <img
            v-if="tutor"
            :src="tutor.photo"
            :alt="tutor.name"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Main Content -->
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        <!-- Card Data Lengkap -->
        <div class="hifi-card p-6 sm:p-8 relative z-10">
          <!-- Loading State -->
          <div v-if="isLoading" class="text-center py-12">
            <div
              class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"
            ></div>
            <p class="mt-4 text-sm font-medium text-[#5a6370]">Memuat data profil...</p>
          </div>

          <!-- Error State -->
          <div v-else-if="errorMessage" class="text-center py-12 text-red-600">
            <p>{{ errorMessage }}</p>
            <button
              @click="loadProfile"
              class="mt-4 bg-[#1D9E75] hover:bg-[#178a61] text-white px-6 py-2 rounded-lg"
            >
              Coba Lagi
            </button>
          </div>

          <!-- Profile Content -->
          <template v-else>
            <!-- Detail Pribadi -->
            <div class="mb-8">
              <div class="flex justify-between items-center mb-4 border-b pb-2">
                <h3 class="text-xl font-semibold text-[#1D9E75]">Detail Pribadi</h3>
                <button
                  @click="editProfile"
                  type="button"
                  class="w-full sm:w-auto bg-[#1D9E75] hover:bg-[#178a61] text-white px-6 py-2 rounded-lg font-medium transition"
                >
                  Edit Profil
                </button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Nama Lengkap</p>
                  <p class="font-medium text-gray-800">{{ tutor.name }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Email</p>
                  <p class="font-medium text-gray-800">{{ tutor.email }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Jenis Kelamin</p>
                  <p class="font-medium text-gray-800">{{ formatGender(tutor.gender) }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Tanggal Lahir</p>
                  <p class="font-medium text-gray-800">{{ formatDate(tutor.dateOfBirth) }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">No. Telepon</p>
                  <p class="font-medium text-gray-800">{{ tutor.phone }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Agama</p>
                  <p class="font-medium text-gray-800">{{ capitalize(tutor.religion) }}</p>
                </div>
              </div>
            </div>

            <!-- Detail Alamat -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Detail Alamat
              </h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Provinsi</p>
                  <p class="font-medium text-gray-800">{{ tutor.address.province || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Kota / Kabupaten</p>
                  <p class="font-medium text-gray-800">{{ tutor.address.regency || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Kecamatan</p>
                  <p class="font-medium text-gray-800">{{ tutor.address.district || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Desa / Kelurahan</p>
                  <p class="font-medium text-gray-800">{{ tutor.address.subdistrict || "-" }}</p>
                </div>
                <div class="sm:col-span-2">
                  <p class="text-sm font-medium text-[#5a6370]">Alamat Lengkap</p>
                  <p class="font-medium text-gray-800">{{ tutor.address.street || "-" }}</p>
                </div>
              </div>

              <!-- Map -->
              <div
                class="mt-4 w-full h-64 bg-gray-200 rounded-lg overflow-hidden relative"
              >
                <!-- Google Maps Iframe -->
                <iframe
                  v-if="tutor.latitude && tutor.longitude"
                  :src="`https://www.google.com/maps?q=${tutor.latitude},${tutor.longitude}&hl=id&z=15&output=embed`"
                  width="100%"
                  height="100%"
                  style="border: 0"
                  allowfullscreen=""
                  loading="lazy"
                  class="w-full h-full"
                >
                </iframe>
                <!-- Fallback jika tidak ada koordinat -->
                <div
                  v-else
                  class="flex items-center justify-center h-full bg-gray-100"
                >
                  <div class="text-center text-gray-500 p-4">
                    <svg
                      class="w-12 h-12 mx-auto mb-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <p class="text-sm font-medium">Lokasi belum tersedia</p>
                    <p class="text-xs mt-1">
                      {{ tutor.address.street || "Alamat belum diisi" }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Detail Tutor -->
            <div class="mb-8">
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Detail Tutor
              </h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Mata Pelajaran</p>
                  <p class="font-medium text-gray-800">{{ tutor.subjects.join(", ") || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Jenjang</p>
                  <p class="font-medium text-gray-800">{{ tutor.levels.join(", ") || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Keahlian</p>
                  <p class="font-medium text-gray-800">{{ tutor.qualification.join(", ") || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Pengalaman</p>
                  <p class="font-medium text-gray-800">{{ tutor.experience || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Metode Pembelajaran</p>
                  <p class="font-medium text-gray-800">{{ capitalize(tutor.courseMode) || "-" }}</p>
                </div>
                <div>
                  <p class="text-sm font-medium text-[#5a6370]">Harga Per Pertemuan</p>
                  <p class="font-medium text-gray-800">{{ tutor.price && formatRupiah(tutor.price) || "-" }}</p>
                </div>
              </div>
            </div>

            <!-- Tentang Saya -->
            <div
              v-if="tutor.description"
              class="mb-8"
            >
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Tentang Saya
              </h3>
              <p class="text-gray-700 whitespace-pre-wrap">
                {{ tutor.description }}
              </p>
            </div>

            <!-- Riwayat Pendidikan -->
            <div
              v-if="tutor.education.length > 0"
              class="mb-8"
            >
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Riwayat Pendidikan
              </h3>
              <div class="space-y-4">
                <div
                  v-for="(edu, index) in tutor.education"
                  :key="index"
                  class="bg-gray-50 rounded-lg p-4"
                >
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <h5 class="font-semibold text-gray-800">
                        {{ edu.title }}
                      </h5>
                      <p class="text-sm text-gray-600">
                        {{ edu.org }}
                      </p>
                    </div>
                    <span class="text-xs text-gray-500">{{ edu.period }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div
              class="flex flex-col sm:flex-row justify-end items-center gap-4 pt-4 border-t"
            >
              <button
                @click="logout"
                type="button"
                class="w-full sm:w-auto border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-6 py-2 rounded-lg font-medium transition"
              >
                Keluar
              </button>
            </div>
          </template>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { ArrowLeft } from "lucide-vue-next";
import NavbarTutor from "@/components/layout/navbar-tutor.vue";
import { logout as endSession } from "@/services/authService";
import { getMyProfile } from "@/services/tutorAccountService";
import { confirmAction } from "@/utils/dialog";
import { capitalize, formatDate, formatGender, formatRupiah } from "@/utils/format";

const router = useRouter();
const isLoading = ref(true);
const errorMessage = ref("");
const tutor = ref(null);

const loadProfile = async () => {
  isLoading.value = true;
  errorMessage.value = "";
  try {
    tutor.value = await getMyProfile();
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

const editProfile = () => router.push("/tutor/edit-profile");
const handleBack = () => router.push("/tutor/dashboard");
const logout = async () => {
  if (await confirmAction("Apakah Anda yakin ingin keluar?", "Keluar")) {
    await endSession();
    router.push("/login");
  }
};

onMounted(loadProfile);
</script>

<style scoped>
/* Responsif tambahan */
@media (max-width: 640px) {
  .profile-card {
    padding: 1.5rem;
  }
}
</style>
