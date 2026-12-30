<template>
  <div
    class="min-h-screen bg-gray-50 text-gray-800 pb-24 relative px-4 md:px-8"
  >
    <!-- 🌟 Splash / Popup -->
    <transition name="fade-scale">
      <div
        v-if="showSplash"
        class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      >
        <div
          class="bg-white p-6 rounded-2xl shadow-lg max-w-md text-center relative animate-fadeIn"
        >
          <button
            @click="closeSplash"
            class="absolute top-2 right-3 text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>

          <ShieldCheck class="w-16 h-16 mx-auto mb-3 text-primary" />

          <h2 class="text-lg font-semibold text-gray-800 mb-2">
            Akun Kamu Sedang Dalam Proses Verifikasi
          </h2>
          <p class="text-sm text-gray-600 leading-relaxed">
            Sambil menunggu proses verifikasi oleh admin, yuk lengkapi dan
            percantik
            <b>profil publikmu</b>. Profil yang menarik akan membantu calon
            siswa memilih kamu sebagai tutor mereka.
          </p>

          <button
            @click="closeSplash"
            class="mt-5 bg-primary text-white px-5 py-2 rounded-lg font-medium hover:bg-primary/90"
          >
            Oke, Saya Mengerti
          </button>
        </div>
      </div>
    </transition>

    <div v-if="!tutor" class="py-24 text-center text-sm text-gray-600">
      <template v-if="errorMessage">
        <p class="mb-4">{{ errorMessage }}</p>
        <button class="bg-primary text-white px-5 py-2 rounded-lg" @click="loadProfile">Coba Lagi</button>
      </template>
      <p v-else>Memuat profil...</p>
    </div>

    <template v-else>
    <!-- 🧠 Header -->
    <header class="bg-white border-b py-8 rounded-b-2xl shadow-sm relative">
      <!-- Logout Button -->
      <button
        @click="handleLogout"
        class="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
        title="Logout"
      >
        <LogOut :size="18" />
        <span class="hidden md:inline">Logout</span>
      </button>

      <div
        class="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-6"
      >
        <img :src="tutor.photo" alt="" class="w-28 h-28 rounded-full object-cover shadow" />

        <div class="flex-1">
          <h1 class="text-2xl font-semibold text-gray-800 mb-1">{{ tutor.name }}</h1>
          <p class="text-sm text-gray-500">Tutor Baru Bimbel Lazuardy</p>
          <span
            class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800"
          >
            Menunggu Verifikasi Admin
          </span>
          <div class="flex gap-2 mt-3 flex-wrap">
            <span
              v-for="subject in tutor.subjects"
              :key="subject"
              class="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full"
            >
              {{ subject }}
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- Kelengkapan profil -->
    <div class="max-w-6xl mx-auto mt-6">
      <div class="flex justify-between mb-1">
        <span class="text-sm font-medium text-gray-700">Kelengkapan Profil</span>
        <span class="text-sm text-gray-600">{{ progress }}%</span>
      </div>
      <div class="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div class="h-2 bg-primary" :style="{ width: progress + '%' }"></div>
      </div>
    </div>

    <main class="max-w-6xl mx-auto py-8 space-y-10">
      <section class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold text-gray-800">Data Pribadi</h2>
          <button class="text-sm text-primary hover:underline" @click="openEdit('personal')">
            Edit
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="text-xs text-gray-500">Jenis Kelamin</p>
            <p class="text-sm font-medium text-gray-800">{{ formatGender(tutor.gender) || "Belum diisi" }}</p>
          </div>
          <div>
            <p class="text-xs text-gray-500">Tanggal Lahir</p>
            <p class="text-sm font-medium text-gray-800">{{ tutor.dateOfBirth && formatDate(tutor.dateOfBirth) || "Belum diisi" }}</p>
          </div>
          <div>
            <p class="text-xs text-gray-500">No. Telepon</p>
            <p class="text-sm font-medium text-gray-800">{{ tutor.phone || "Belum diisi" }}</p>
          </div>
          <div>
            <p class="text-xs text-gray-500">Agama</p>
            <p class="text-sm font-medium text-gray-800">{{ capitalize(tutor.religion) || "Belum diisi" }}</p>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold text-gray-800">Alamat</h2>
          <button class="text-sm text-primary hover:underline" @click="openEdit('address')">
            Edit
          </button>
        </div>
        <div>
            <p class="text-xs text-gray-500">Alamat Lengkap</p>
            <p class="text-sm font-medium text-gray-800">{{ addressText || "Belum diisi" }}</p>
          </div>
      </section>

      <section class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold text-gray-800">Harga &amp; Data Bank</h2>
          <button class="text-sm text-primary hover:underline" @click="openEdit('bank')">
            Edit
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="text-xs text-gray-500">Harga Per Pertemuan</p>
            <p class="text-sm font-semibold text-gray-800">
              {{ tutor.price ? formatRupiah(tutor.price) : "Ditentukan admin" }}
            </p>
          </div>
          <div>
            <p class="text-xs text-gray-500">Rekening</p>
            <p class="text-sm font-medium text-gray-800">
              Demi keamanan, rekening tersimpan tidak ditampilkan.
            </p>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold text-gray-800">Profil Mengajar</h2>
          <button class="text-sm text-primary hover:underline" @click="openEdit('lesson')">
            Edit
          </button>
        </div>
        <p class="text-sm leading-relaxed text-gray-600 mb-4">
          {{ tutor.description || "Belum ada deskripsi diri." }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p class="text-xs text-gray-500">Metode Pembelajaran</p>
            <p class="text-sm font-medium text-gray-800">{{ capitalize(tutor.courseMode) || "Belum diisi" }}</p>
          </div>
          <div>
            <p class="text-xs text-gray-500">Cara Mengajar</p>
            <p class="text-sm font-medium text-gray-800">{{ tutor.learningMethod || "Belum diisi" }}</p>
          </div>
          <div class="md:col-span-2">
            <p class="text-xs text-gray-500">Keahlian</p>
            <p class="text-sm font-medium text-gray-800">{{ tutor.qualification.join(", ") || "Belum diisi" }}</p>
          </div>
        </div>
        <h3 class="text-xs text-gray-500 mt-4 mb-2">Jadwal Mengajar</h3>
        <p v-if="!tutor.schedules.length" class="text-sm text-gray-500">
          Belum ada jadwal mengajar. Klik Edit untuk menambahkan.
        </p>
        <div v-else class="divide-y divide-gray-100 border rounded-lg overflow-hidden">
          <div
            v-for="schedule in tutor.schedules"
            :key="schedule.day"
            class="flex items-center justify-between px-4 py-3 text-sm"
          >
            <span class="font-medium text-gray-800">{{ schedule.dayName }}</span>
            <span class="text-gray-600">{{ schedule.slots.map((s) => s.time).join(", ") }}</span>
          </div>
        </div>
      </section>

      <section class="bg-white p-6 rounded-xl shadow-sm">
        <div class="flex justify-between items-center mb-3">
          <h2 class="text-lg font-semibold text-gray-800">Pendidikan &amp; Pengalaman</h2>
          <button class="text-sm text-primary hover:underline" @click="openEdit('experience')">
            Edit
          </button>
        </div>
        <p class="text-sm text-gray-600">{{ tutor.experience || "Belum ada data pengalaman." }}</p>
        <div
          v-for="(education, index) in tutor.education"
          :key="index"
          class="flex justify-between text-sm mt-4 pt-4 border-t"
        >
          <div>
            <b>{{ education.title }}</b>
            <div class="text-xs text-gray-500">{{ education.org }}</div>
          </div>
          <div class="text-xs text-gray-500">{{ education.period }}</div>
        </div>
      </section>
    </main>
    </template>

    <TutorEditModal
      v-if="editing"
      :section="editing"
      :profile="tutor"
      @close="editing = ''"
      @saved="handleSaved"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import { LogOut, ShieldCheck } from "lucide-vue-next";
import TutorEditModal from "@/components/tutor/TutorEditModal.vue";
import { logout, refreshUser } from "@/services/authService";
import { homePathFor } from "@/services/session";
import { getMyProfile } from "@/services/tutorAccountService";
import { confirmAction, notify } from "@/utils/dialog";
import { capitalize, formatDate, formatGender, formatRupiah } from "@/utils/format";

const STATUS_CHECK_INTERVAL = 30_000;

const router = useRouter();
const tutor = ref(null);
const errorMessage = ref("");
const editing = ref("");
const showSplash = ref(true);
let statusTimer = null;

const closeSplash = () => {
  showSplash.value = false;
};
const openEdit = (section) => {
  editing.value = section;
};

const addressText = computed(() => {
  const { street, subdistrict, district, regency, province } = tutor.value.address;
  return [street, subdistrict, district, regency, province].filter(Boolean).join(", ");
});

const progress = computed(() => {
  const t = tutor.value;
  const parts = [
    t.name, t.gender, t.dateOfBirth, t.phone, t.religion, addressText.value,
    t.description, t.courseMode, t.learningMethod, t.experience,
    t.qualification.length, t.schedules.length,
  ];
  return Math.round((parts.filter(Boolean).length / parts.length) * 100);
});

async function loadProfile() {
  errorMessage.value = "";
  try {
    tutor.value = await getMyProfile();
  } catch (error) {
    errorMessage.value = error.message;
  }
}

async function handleSaved() {
  editing.value = "";
  await loadProfile();
}

/** Pindah halaman begitu admin menyetujui atau menolak pendaftaran. */
async function checkStatus() {
  try {
    const target = homePathFor(await refreshUser());
    if (target === router.currentRoute.value.path) return;
    clearInterval(statusTimer);
    if (target === "/tutor/dashboard") {
      await notify("Selamat! Akun Anda telah disetujui oleh admin.", "success");
    }
    router.replace(target);
  } catch {
    // Dicoba lagi pada pengecekan berikutnya
  }
}

const handleLogout = async () => {
  if (await confirmAction("Apakah Anda yakin ingin keluar?", "Keluar")) {
    await logout();
    router.push("/login");
  }
};

onMounted(() => {
  loadProfile();
  checkStatus();
  statusTimer = setInterval(checkStatus, STATUS_CHECK_INTERVAL);
});
onUnmounted(() => clearInterval(statusTimer));
</script>

<style scoped>
.bg-primary {
  background-color: #2ba9b2;
}
.text-primary {
  color: #2ba9b2;
}

/* Fade + Scale Animasi */
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.3s ease;
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
