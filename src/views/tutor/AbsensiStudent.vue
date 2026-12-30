<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    <div class="relative z-50">
      <NavbarTutor />
    </div>

    <div class="flex flex-col flex-1">
      <!-- Header Section -->
      <div class="bg-[#1D9E75] py-8 px-6">
        <div class="max-w-6xl mx-auto">
          <button
            @click="goBack"
            class="mb-4 flex items-center text-white hover:text-white/80 transition-colors"
          >
            <ArrowLeft class="w-5 h-5 mr-2" />
            Kembali
          </button>

          <!-- Student Info -->
          <div class="flex items-center space-x-4 text-white">
            <div
              class="w-20 h-20 rounded-full overflow-hidden bg-white border-4 border-white"
            >
              <img
                :src="student.photo"
                :alt="student.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 class="text-3xl md:text-4xl font-black text-white tracking-tight font-heading">{{ student.name }}</h1>
              <p class="text-white/90">{{ student.subject }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"
          ></div>
          <p class="mt-4 text-sm font-medium text-[#5a6370]">Memuat data absensi...</p>
        </div>

        <!-- Content -->
        <template v-else>
          <!-- Progress Section -->
          <div class="hifi-card p-6 mb-6">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-lg font-semibold text-gray-800">
                {{ student.subject }} - {{ student.sessions }} Pertemuan
              </h2>
              <p class="text-sm font-medium text-[#5a6370]">
                Sesi selesai: {{ student.completedSessions }} dari
                {{ student.sessions }}
              </p>
            </div>

            <!-- Progress Bar -->
            <div
              class="relative w-full bg-gray-200 rounded-full h-6 overflow-hidden"
            >
              <div
                class="absolute top-0 left-0 h-full bg-[#1D9E75] transition-all duration-300"
                :style="{ width: `${student.progress}%` }"
              ></div>
              <div
                class="absolute inset-0 flex items-center justify-center text-xs font-semibold text-gray-700"
              >
                {{ student.progress }}%
              </div>
            </div>
          </div>

          <!-- Schedule Calendar -->
          <div class="hifi-card p-6 mb-6">
            <h2 class="text-lg font-semibold text-[#1D9E75] mb-4">
              Jadwal Tutor
            </h2>

            <!-- Date Navigation -->
            <div class="flex items-center justify-center space-x-4 mb-6">
              <button
                @click="previousWeek"
                class="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft class="w-5 h-5 text-gray-600" />
              </button>

              <div class="flex items-center space-x-2">
                <Calendar class="w-5 h-5 text-[#1D9E75]" />
                <span class="text-sm font-medium text-gray-700">{{
                  currentWeekRange
                }}</span>
              </div>

              <button
                @click="nextWeek"
                class="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronRight class="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <!-- Days Grid -->
            <div class="grid grid-cols-7 gap-2 mb-6">
              <div v-for="day in weekDays" :key="day.date" class="text-center">
                <div class="text-xs text-gray-500 mb-2">{{ day.name }}</div>
                <div
                  :class="[
                    'p-2 rounded-lg text-sm font-medium transition-colors',
                    day.hasSession
                      ? 'bg-[#1D9E75] text-white'
                      : 'bg-gray-100 text-gray-600',
                  ]"
                >
                  {{ day.date }}
                </div>
              </div>
            </div>
          </div>

          <!-- Meeting Link Section (Online Mode Only) -->
          <div
            v-if="meetingLinkData.courseMode === 'online'"
            class="hifi-card p-6 mb-6"
          >
            <h2 class="text-lg font-semibold text-[#1D9E75] mb-4">
              Link Kelas Online
            </h2>

            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Link Meeting (Zoom / Google Meet)
                </label>
                <input
                  v-model="meetingLinkData.link"
                  type="url"
                  :disabled="meetingLinkData.isSent"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9E75] disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="https://meet.google.com/abc-defg-hij atau https://zoom.us/j/123456789"
                />
              </div>

              <div class="flex items-center gap-3">
                <button
                  v-if="!meetingLinkData.isSent"
                  @click="sendMeetingLinkToStudent"
                  :disabled="isSendingLink || !meetingLinkData.link"
                  class="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span v-if="isSendingLink">Mengirim...</span>
                  <span v-else>Kirim Link ke Student</span>
                </button>

                <span
                  v-else
                  class="px-6 py-3 bg-green-100 text-green-700 rounded-lg font-semibold flex items-center gap-2"
                >
                  <CheckCircle class="w-5 h-5" />
                  Link Sudah Dikirim
                </span>
              </div>

              <p class="text-sm font-medium text-[#5a6370]">
                Link akan otomatis muncul di jadwal student dan notifikasi akan dikirim.
              </p>
            </div>
          </div>

          <!-- Review Pembelajaran -->
          <div class="hifi-card p-6 mb-6">
            <h2 class="text-lg font-semibold text-[#1D9E75] mb-4">
              Review Pembelajaran
            </h2>

            <div class="flex flex-wrap gap-2 mb-4">
              <button
                v-for="session in sessionData"
                :key="session.id"
                @click="selectedSession = session.id"
                :class="[
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  selectedSession === session.id
                    ? 'bg-[#1D9E75] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
                ]"
              >
                Pertemuan {{ session.id }}
              </button>
            </div>

            <!-- Session Content -->
            <div v-if="currentSessionData" class="space-y-4">
              <!-- Materi yang di pelajari -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Materi yang di pelajari</label
                >
                <input
                  v-model="currentSessionData.material"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
                  placeholder="Masukkan materi yang dipelajari"
                />
              </div>

              <!-- Nilai tugas -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Nilai tugas</label
                >
                <input
                  v-model="currentSessionData.score"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
                  placeholder="Masukkan nilai tugas"
                />
              </div>

              <!-- Review dari tutor -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Review dari tutor</label
                >
                <textarea
                  v-model="currentSessionData.review"
                  rows="4"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
                  placeholder="Masukkan review pembelajaran"
                ></textarea>
              </div>

              <!-- Dokumen tasi pertemuan -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2"
                  >Dokumentasi pertemuan</label
                >

                <!-- Show existing document if available -->
                <div
                  v-if="currentSessionData.documentUrl && !uploadedFile"
                  class="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <p class="text-sm text-blue-800 mb-2">
                    Dokumen sudah diupload: {{ currentSessionData.fileName }}
                  </p>
                  <a
                    :href="currentSessionData.documentUrl"
                    target="_blank"
                    class="text-sm text-[#1D9E75] hover:underline"
                  >
                    Lihat Dokumen →
                  </a>
                </div>

                <div
                  :class="[
                    'border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer',
                    isDragging
                      ? 'border-[#1D9E75] bg-[#1D9E75]/5'
                      : 'border-gray-300 hover:border-[#1D9E75]',
                  ]"
                  @click="$refs.fileInput.click()"
                  @dragover.prevent="isDragging = true"
                  @dragleave.prevent="isDragging = false"
                  @drop.prevent="handleFileDrop"
                >
                  <input
                    ref="fileInput"
                    type="file"
                    class="hidden"
                    @change="handleFileUpload"
                    accept="image/*,.pdf"
                  />
                  <Upload
                    :class="[
                      'w-12 h-12 mx-auto mb-2 transition-colors',
                      isDragging ? 'text-[#1D9E75]' : 'text-gray-400',
                    ]"
                  />
                  <p class="text-sm font-medium text-[#5a6370]">
                    Drag & Drop atau klik<br />Upload foto pertemuan
                  </p>
                  <button
                    class="mt-4 px-6 py-2 bg-[#1D9E75] text-white rounded-lg text-sm font-medium hover:bg-[#178a61] transition-colors"
                  >
                    Pilih File
                  </button>
                </div>
                <p
                  v-if="uploadedFile"
                  class="mt-2 text-sm text-gray-600"
                >
                  File: {{ uploadedFile.name }}
                </p>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end">
            <button
              @click="saveAttendance"
              :disabled="isSaving"
              class="px-8 py-3 bg-[#1D9E75] hover:bg-[#178a61] text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span v-if="isSaving">Menyimpan...</span>
              <span v-else>Simpan Absensi</span>
              <div
                v-if="isSaving"
                class="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"
              ></div>
            </button>
          </div>
        </template>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Upload,
  CheckCircle,
} from "lucide-vue-next";
import NavbarTutor from "@/components/layout/navbar-tutor.vue";
import {
  getStudentAttendance,
  saveSessionReport,
  sendMeetingLink,
} from "@/services/tutorAccountService";
import { notify } from "@/utils/dialog";
import { validateProofFile } from "@/utils/file";
import { formatDate, toDateKey } from "@/utils/format";
import { addDays, startOfWeek } from "@/utils/week";

const router = useRouter();
const route = useRoute();

const isLoading = ref(true);
const isSendingLink = ref(false);
const isDragging = ref(false);
const isSaving = ref(false);

const student = ref({});
const studentPackageId = ref(null);
const meetingLinkData = ref({ scheduleId: null, link: "", isSent: false, courseMode: "" });

const selectedSession = ref(1);
const sessionData = ref([]);
const uploadedFile = ref(null);
const currentSessionData = computed(() =>
  sessionData.value.find((session) => session.id === selectedSession.value)
);

const currentWeekStart = ref(startOfWeek(new Date()));
const scheduleDates = ref([]);
const currentWeekRange = computed(() => {
  const format = { day: "numeric", month: "short" };
  const end = addDays(currentWeekStart.value, 6);
  return `${formatDate(currentWeekStart.value, format)} - ${formatDate(end, format)}`;
});
const weekDays = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const date = addDays(currentWeekStart.value, i);
    const key = toDateKey(date);
    return {
      name: formatDate(date, { weekday: "long" }),
      date: date.getDate(),
      hasSession: scheduleDates.value.some((schedule) => schedule.date?.startsWith(key)),
    };
  })
);
const shiftWeek = (days) => {
  currentWeekStart.value = addDays(currentWeekStart.value, days);
};
const previousWeek = () => shiftWeek(-7);
const nextWeek = () => shiftWeek(7);

const goBack = () => router.push("/tutor/dashboard");

const processFile = (file) => {
  if (!file) return;
  const problem = validateProofFile(file);
  if (problem) {
    notify(problem, "warning");
    return;
  }
  uploadedFile.value = file;
};
const handleFileUpload = (event) => processFile(event.target.files[0]);
const handleFileDrop = (event) => {
  isDragging.value = false;
  processFile(event.dataTransfer.files[0]);
};

watch(selectedSession, () => {
  uploadedFile.value = null;
});

const loadAttendanceData = async () => {
  const data = await getStudentAttendance(route.query.id);
  student.value = {
    id: data.student.id,
    name: data.student.name,
    subject: data.student.subject,
    photo: data.student.photo,
    sessions: data.sessions.total,
    completedSessions: data.sessions.completed,
    progress: data.sessions.progress,
  };
  studentPackageId.value = data.student_package_id;
  scheduleDates.value = data.schedule_dates || [];

  const [nextSchedule] = scheduleDates.value;
  if (nextSchedule) {
    meetingLinkData.value = {
      scheduleId: nextSchedule.schedule_id,
      link: nextSchedule.meeting_link || "",
      isSent: Boolean(nextSchedule.meeting_link_sent),
      courseMode: nextSchedule.course_mode,
    };
  }

  sessionData.value = Array.from({ length: data.sessions.total }, (_, i) => {
    const report = data.session_reports?.find((r) => r.session_number === i + 1);
    return {
      id: i + 1,
      material: report?.material || "",
      score: report?.score || "",
      review: report?.review || "",
      fileName: report?.document_url?.split("/").pop() || "",
      documentUrl: report?.document_url || null,
    };
  });
};

const saveAttendance = async () => {
  if (!currentSessionData.value) {
    notify("Pilih pertemuan terlebih dahulu.", "warning");
    return;
  }
  isSaving.value = true;
  try {
    const { material, score, review } = currentSessionData.value;
    const body = new FormData();
    body.append("student_package_id", studentPackageId.value);
    body.append("session_number", selectedSession.value);
    body.append("material", material);
    body.append("score", score);
    body.append("review", review);
    body.append("session_date", toDateKey(new Date()));
    if (uploadedFile.value) body.append("document", uploadedFile.value);

    await saveSessionReport(body);
    await loadAttendanceData();
    uploadedFile.value = null;
    notify("Data absensi berhasil disimpan!", "success");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSaving.value = false;
  }
};

const sendMeetingLinkToStudent = async () => {
  const { link, scheduleId } = meetingLinkData.value;
  if (!/^https:\/\/\S+$/.test(link)) {
    notify("Link tidak valid. Contoh: https://meet.google.com/abc-defg-hij", "warning");
    return;
  }
  isSendingLink.value = true;
  try {
    await sendMeetingLink(student.value.id, scheduleId, link);
    meetingLinkData.value.isSent = true;
    notify("Link meeting berhasil dikirim ke siswa!", "success");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSendingLink.value = false;
  }
};

onMounted(async () => {
  try {
    await loadAttendanceData();
    isLoading.value = false;
  } catch (error) {
    await notify(error.message, "error");
    goBack();
  }
});
</script>

<style scoped>
</style>
