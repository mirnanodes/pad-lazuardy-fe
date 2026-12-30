<template>
  <div class="min-h-screen bg-gray-50 text-gray-800 pb-24 relative">
    <Navbar />

    <!-- Loading State -->
    <div v-if="isLoading" class="lz-main-wrapper flex items-center justify-center min-h-screen">
      <div class="text-center">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"
        ></div>
        <p class="mt-4 text-gray-600">Memuat data tutor...</p>
      </div>
    </div>

    <!-- Content -->
    <div v-else-if="tutor" class="lz-main-wrapper">
      <!-- Header -->
      <header class="bg-white border-b py-8">
        <div
          class="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-6 px-4"
        >
          <img
            :src="tutor.photo"
            alt="profile"
            class="w-28 h-28 rounded-full object-cover shadow"
            @error="usePlaceholderPhoto"
          />
          <div>
            <h1 class="text-2xl font-semibold text-gray-800">
              {{ tutor.name }}
            </h1>
            <p class="text-sm text-gray-500">
              {{ tutor.subjects.join(", ") || "-" }}
            </p>
            <div class="flex gap-2 mt-3 flex-wrap">
              <span
                v-if="tutor.courseMode"
                class="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full capitalize"
              >
                {{ tutor.courseMode }}
              </span>
            </div>
          </div>
        </div>
      </header>

      <!-- Body -->
      <main class="max-w-4xl mx-auto px-4 py-8 space-y-12">
        <!-- Tentang Tutor -->
        <section>
          <h2 class="text-lg font-semibold mb-2 text-gray-800">
            Tentang Tutor
          </h2>
          <p class="text-sm leading-relaxed text-gray-600">
            {{ tutor.description || "-" }}
          </p>
          <div class="mt-4 grid grid-cols-2 gap-4">
            <div class="bg-white p-4 rounded-lg border">
              <p class="text-sm text-gray-500">Tarif per Pertemuan</p>
              <p class="text-xl font-bold text-primary">
                {{ formatPrice(tutor.price) }}
              </p>
            </div>
            <div class="bg-white p-4 rounded-lg border">
              <p class="text-sm text-gray-500">Rating</p>
              <p class="text-xl font-bold text-yellow-500">
                ★ {{ tutor.rating.toFixed(1) }}
              </p>
              <p class="text-xs text-gray-500">{{ tutor.reviewCount }} ulasan</p>
            </div>
          </div>
        </section>

        <!-- Penilaian -->
        <section>
          <h2 class="text-lg font-semibold mb-3 text-gray-800">
            Penilaian kelas
          </h2>
          <div class="flex items-center gap-6">
            <div class="text-center">
              <div class="text-4xl font-bold text-primary">
                {{ tutor.rating.toFixed(1) }}
              </div>
              <div class="text-xs text-gray-500">
                {{ tutor.reviewCount }} ulasan
              </div>
            </div>
            <div class="flex-1 space-y-2">
              <div v-for="(val, key) in tutor.ratings" :key="key">
                <div class="flex justify-between text-sm mb-1">
                  <span class="capitalize">{{ key }}</span>
                  <span>{{ val.toFixed(1) }}</span>
                </div>
                <div
                  class="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden"
                >
                  <div
                    class="h-1.5 bg-primary"
                    :style="{ width: (val / 5) * 100 + '%' }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Jadwal -->
        <section>
          <h2 class="text-lg font-semibold mb-4 text-gray-800">Jadwal</h2>

          <!-- Info -->
          <div
            class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3"
          >
            <svg
              class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd"
              />
            </svg>
            <p class="text-sm text-blue-800">
              Pilih waktu untuk sesi pertamamu. Jam ditampilkan dalam WIB.
            </p>
          </div>

          <!-- Calendar Navigation -->
          <div class="bg-white border rounded-lg p-4">
            <div class="flex items-center justify-between mb-4">
              <button
                @click="previousWeek"
                class="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <div class="text-center">
                <h3 class="font-semibold text-gray-800">
                  {{ currentWeekRange }}
                </h3>
              </div>

              <button
                @click="nextWeek"
                class="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            <!-- Timezone -->
            <div class="flex justify-end mb-4">
              <div
                class="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-lg"
              >
                Asia/Jakarta (GMT +7:00)
              </div>
            </div>

            <!-- Calendar Grid -->
            <div class="overflow-x-auto">
              <div class="min-w-[700px]">
                <!-- Days Header -->
                <div class="grid grid-cols-7 gap-2 mb-4">
                  <div
                    v-for="day in weekDays"
                    :key="day.date"
                    class="text-center"
                  >
                    <div class="text-sm font-medium text-gray-700">
                      {{ day.dayName }}
                    </div>
                    <div
                      class="text-lg font-semibold"
                      :class="day.isToday ? 'text-primary' : 'text-gray-800'"
                    >
                      {{ day.dayNum }}
                    </div>
                    <!-- Indicator bar - warna #41a6c2 jika ada siswa yang booking -->
                    <div
                      class="h-1 mt-2 rounded-full transition-colors"
                      :class="day.hasBookings ? 'bg-[#41a6c2]' : 'bg-gray-200'"
                    ></div>
                  </div>
                </div>

                <!-- Button View Full Schedule -->
                <div class="flex justify-center mb-4">
                  <button
                    @click="showFullSchedule = !showFullSchedule"
                    class="px-6 py-2 border-2 border-gray-300 rounded-lg text-gray-700 font-medium hover:border-primary hover:text-primary transition-colors"
                  >
                    {{
                      showFullSchedule ? "Sembunyikan jadwal" : "Lihat jadwal lengkap"
                    }}
                  </button>
                </div>

                <!-- Time Slots Grid - hanya tampil jika showFullSchedule = true -->
                <div v-if="showFullSchedule" class="grid grid-cols-7 gap-2">
                  <div
                    v-for="day in weekDays"
                    :key="'slots-' + day.date"
                    class="space-y-2"
                  >
                    <!-- Tampilkan "Tidak ada jadwal" jika tidak ada jam available -->
                    <div
                      v-if="day.availableSlots.length === 0"
                      class="text-xs text-gray-400 text-center py-2"
                    >
                      Tidak ada jadwal
                    </div>

                    <!-- Tampilkan time slots yang available (belum dibooking) -->
                    <button
                      v-for="slot in day.availableSlots"
                      :key="slot.time"
                      @click="selectTimeSlot(day, slot)"
                      class="w-full py-2 px-2 text-sm rounded-lg transition hover:shadow-sm font-medium"
                      :class="[
                        selectedSlot?.date === day.date &&
                        selectedSlot?.time === slot.time
                          ? 'bg-teal-100 border-2 border-teal-500 text-teal-700'
                          : 'border border-gray-300 hover:border-primary hover:bg-primary/5 text-gray-700',
                      ]"
                    >
                      {{ slot.time }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Testimoni -->
        <section>
          <h2 class="text-lg font-semibold mb-3 text-gray-800">Testimoni</h2>
          <p v-if="!tutor.reviews.length" class="text-sm text-gray-500">Belum ada testimoni.</p>
          <div
            v-for="t in tutor.reviews"
            :key="t.id"
            class="py-3 border-b last:border-0"
          >
            <div class="flex items-start gap-3">
              <img :src="t.photo" class="w-10 h-10 rounded-full object-cover" />
              <div>
                <div class="flex justify-between items-center">
                  <b class="text-sm">{{ t.name }}</b>
                  <span class="text-yellow-500 text-xs font-semibold"
                    >★ {{ t.rating }}</span
                  >
                </div>
                <p class="text-xs text-gray-500">{{ t.date }}</p>
                <p class="text-sm mt-1 text-gray-700">{{ t.comment }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- CV -->
        <section>
          <h2 class="text-lg font-semibold mb-3 text-gray-800">
            Pendidikan & Pengalaman
          </h2>
          <p v-if="tutor.experience" class="text-sm text-gray-600 mb-2">{{ tutor.experience }}</p>
          <div v-for="(cv, idx) in tutor.education" :key="idx" class="py-2">
            <div class="flex justify-between text-sm">
              <div>
                <b>{{ cv.title }}</b>
                <div class="text-xs text-gray-500">{{ cv.org }}</div>
              </div>
              <div class="text-xs text-gray-500">{{ cv.period }}</div>
            </div>
          </div>
        </section>
      </main>

      <!-- Tombol fixed bawah -->
      <div
        class="lz-main-wrapper fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4"
      >
        <div class="max-w-4xl mx-auto">
          <!-- Info jadwal terpilih -->
          <div
            v-if="selectedSlot"
            class="mb-3 p-3 bg-teal-50 border border-teal-200 rounded-lg"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <svg
                  class="w-5 h-5 text-teal-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clip-rule="evenodd"
                  />
                </svg>
                <div>
                  <p class="text-sm font-medium text-teal-900">
                    Jadwal Terpilih:
                  </p>
                  <p class="text-xs text-teal-700">
                    {{ selectedSlot.fullDate }} • {{ selectedSlot.time }}
                  </p>
                </div>
              </div>
              <button
                @click="selectedSlot = null"
                class="text-teal-600 hover:text-teal-800 text-sm font-medium"
              >
                Ubah
              </button>
            </div>
          </div>

          <div class="flex justify-between gap-4">
            <button
              @click="goBack"
              class="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition w-full md:w-auto"
            >
              Kembali
            </button>
            <button
              @click="showConfirm = true"
              :disabled="!selectedSlot"
              class="px-6 py-3 rounded-lg font-semibold transition w-full md:w-auto"
              :class="
                selectedSlot
                  ? 'bg-primary hover:bg-teal-700 text-white cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              "
            >
              {{
                selectedSlot ? "Booking Sesi" : "Pilih Jadwal Terlebih Dahulu"
              }}
            </button>
          </div>
        </div>
      </div>

      <!-- Modal Konfirmasi Jadwal -->
      <div
        v-if="showConfirm"
        class="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 px-4"
      >
        <div class="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
          <h2 class="text-xl font-semibold text-gray-800 mb-4 text-center">
            Konfirmasi Jadwal
          </h2>

          <div class="bg-gray-50 rounded-lg p-4 mb-6">
            <div class="flex items-center gap-3 mb-3">
              <img
                :src="tutor.photo"
                class="w-12 h-12 rounded-full object-cover"
                @error="usePlaceholderPhoto"
              />
              <div>
                <div class="font-semibold text-gray-800">{{ tutor.name }}</div>
                <div class="text-sm text-gray-600">{{ tutor.subjects.join(", ") || "-" }}</div>
              </div>
            </div>

            <div class="border-t pt-3 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Tanggal:</span>
                <span class="font-medium text-gray-800">{{
                  selectedSlot?.fullDate
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Waktu:</span>
                <span class="font-medium text-gray-800">{{
                  selectedSlot?.time
                }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Durasi:</span>
                <span class="font-medium text-gray-800">60 menit</span>
              </div>
              <div class="flex justify-between text-sm border-t pt-2 mt-2">
                <span class="text-gray-600">Harga:</span>
                <span class="font-semibold text-primary">{{
                  formatPrice(tutor.price)
                }}</span>
              </div>
            </div>
          </div>

          <p class="text-sm text-gray-600 mb-6 text-center">
            Jadwal akan dikirim ke tutor untuk dikonfirmasi.
          </p>

          <div class="flex gap-3">
            <button
              @click="showConfirm = false"
              :disabled="isProcessingBooking"
              class="flex-1 px-4 py-3 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Batal
            </button>
            <button
              @click="processBooking"
              :disabled="isProcessingBooking"
              class="flex-1 px-4 py-3 rounded-lg bg-primary text-white hover:bg-teal-700 font-medium transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span
                v-if="isProcessingBooking"
                class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"
              ></span>
              <span>{{
                isProcessingBooking ? "Memproses..." : "Konfirmasi Booking"
              }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Error/Not Found State -->
    <div v-else class="lz-main-wrapper flex items-center justify-center min-h-screen">
      <div class="text-center">
        <p class="text-gray-600">Tutor tidak ditemukan.</p>
        <button
          @click="router.push('/tutors')"
          class="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-teal-700"
        >
          Kembali ke Daftar Tutor
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import Navbar from "@/components/layout/navbar.vue";
import { bookSession, getStudentDashboard } from "@/services/studentService";
import { getTutorProfile } from "@/services/tutorService";
import { notify } from "@/utils/dialog";
import { avatarUrl, formatDate, formatRupiah as formatPrice } from "@/utils/format";
import { addDays, buildWeek, startOfWeek } from "@/utils/week";

const route = useRoute();
const router = useRouter();

const isLoading = ref(true);
const tutor = ref(null);
const showConfirm = ref(false);
const selectedSlot = ref(null);
const showFullSchedule = ref(false);
const isProcessingBooking = ref(false);

const currentWeekStart = ref(startOfWeek(new Date()));
const weekDays = computed(() => buildWeek(currentWeekStart.value, tutor.value?.schedules || []));
const currentWeekRange = computed(() => {
  const range = { day: "numeric", month: "short" };
  const end = addDays(currentWeekStart.value, 6);
  return `${formatDate(currentWeekStart.value, range)} – ${formatDate(end, { ...range, year: "numeric" })}`;
});

const previousWeek = () => {
  currentWeekStart.value = addDays(currentWeekStart.value, -7);
};
const nextWeek = () => {
  currentWeekStart.value = addDays(currentWeekStart.value, 7);
};

const selectTimeSlot = (day, slot) => {
  selectedSlot.value = { date: day.date, fullDate: day.fullDate, time: slot.time };
};

const usePlaceholderPhoto = (event) => {
  event.target.onerror = null;
  event.target.src = avatarUrl(tutor.value.name);
};

async function processBooking() {
  isProcessingBooking.value = true;
  try {
    const { packages } = await getStudentDashboard();
    if (!packages?.some((p) => p.remaining_session > 0)) {
      await notify("Anda belum punya paket belajar aktif. Silakan beli paket dulu.", "warning");
      router.push("/packages");
      return;
    }
    await bookSession({
      tutorId: tutor.value.id,
      date: selectedSlot.value.date,
      time: selectedSlot.value.time,
      price: tutor.value.price,
    });
    await notify("Booking terkirim! Menunggu konfirmasi tutor.", "success");
    router.push("/student/dashboard");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isProcessingBooking.value = false;
    showConfirm.value = false;
  }
}

const goBack = () => router.back();

onMounted(async () => {
  try {
    tutor.value = await getTutorProfile(route.query.id);
  } catch (error) {
    if (error.status !== 404) notify(error.message, "error");
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.bg-primary {
  background-color: #2ba9b2;
}
.text-primary {
  color: #2ba9b2;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
