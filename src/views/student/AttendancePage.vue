<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />

    <div class="lz-main-wrapper">
      <div class="max-w-4xl mx-auto px-4 py-8">
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#41a6c2] border-t-transparent"
          ></div>
          <p class="mt-4 text-gray-600">Memuat data jadwal...</p>
        </div>

        <!-- Content -->
        <template v-else>
          <!-- Header -->
          <div class="mb-8">
            <button
              @click="goBack"
              class="mb-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft class="w-5 h-5 mr-2" />
              Kembali ke Jadwal
            </button>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">
              Konfirmasi Kehadiran
            </h1>
            <p class="text-gray-600">
              Upload bukti kehadiran dan catatan pembelajaran
            </p>
          </div>

          <!-- Schedule Info Card -->
          <div
            class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6"
          >
            <div class="flex items-start gap-4 mb-4">
              <div class="bg-[#41a6c2]/10 p-3 rounded-lg">
                <Calendar class="w-8 h-8 text-[#41a6c2]" />
              </div>
              <div class="flex-1">
                <h2 class="text-xl font-semibold text-gray-800 mb-2">
                  {{ scheduleInfo.subject }}
                </h2>
                <div class="space-y-1 text-sm text-gray-600">
                  <p class="flex items-center gap-2">
                    <User class="w-4 h-4" />
                    Tutor: {{ scheduleInfo.tutorName }}
                  </p>
                  <p class="flex items-center gap-2">
                    <Clock class="w-4 h-4" />
                    {{ scheduleInfo.date }} • {{ scheduleInfo.time }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Attendance Form -->
          <div
            class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6"
          >
            <h3 class="text-lg font-semibold text-gray-800 mb-4">
              Bukti Kehadiran
            </h3>

            <!-- Notes Input -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Catatan Pembelajaran
                <span class="text-gray-400 font-normal">(Opsional)</span>
              </label>
              <textarea
                v-model="formData.notes"
                rows="4"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2] focus:border-transparent"
                placeholder="Tuliskan catatan tentang pembelajaran hari ini (materi yang dipelajari, kesulitan, dll)"
              ></textarea>
            </div>

            <!-- File Upload -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Upload Bukti Kehadiran
                <span class="text-gray-400 font-normal"
                  >(Foto bersama tutor, screenshot meeting, dll)</span
                >
              </label>

              <div
                v-if="!previewUrl"
                @click="$refs.fileInput.click()"
                @dragover.prevent="isDragging = true"
                @dragleave.prevent="isDragging = false"
                @drop.prevent="handleFileDrop"
                :class="[
                  'border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer',
                  isDragging
                    ? 'border-[#41a6c2] bg-[#41a6c2]/5'
                    : 'border-gray-300 hover:border-[#41a6c2]',
                ]"
              >
                <input
                  ref="fileInput"
                  type="file"
                  class="hidden"
                  @change="handleFileSelect"
                  accept="image/*,.pdf"
                />
                <Upload
                  :class="[
                    'w-12 h-12 mx-auto mb-3 transition-colors',
                    isDragging ? 'text-[#41a6c2]' : 'text-gray-400',
                  ]"
                />
                <p class="text-sm text-gray-600 mb-1">
                  Drag & Drop atau klik untuk upload
                </p>
                <p class="text-xs text-gray-400">
                  Format: JPG, PNG, PDF (Maks. 5MB)
                </p>
              </div>

              <!-- Preview -->
              <div
                v-else
                class="border-2 border-[#41a6c2] rounded-lg p-4 relative"
              >
                <button
                  @click="removeFile"
                  class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                >
                  <X class="w-4 h-4" />
                </button>

                <div v-if="fileType === 'image'" class="text-center">
                  <img
                    :src="previewUrl"
                    alt="Preview"
                    class="max-h-64 mx-auto rounded-lg"
                  />
                </div>

                <div v-else class="flex items-center gap-3">
                  <FileText class="w-10 h-10 text-[#41a6c2]" />
                  <div>
                    <p class="font-medium text-gray-800">{{ fileName }}</p>
                    <p class="text-xs text-gray-500">{{ fileSize }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end gap-3">
            <button
              @click="goBack"
              class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
            >
              Batal
            </button>
            <button
              @click="submitAttendance"
              :disabled="isSubmitting"
              class="px-6 py-3 bg-[#41a6c2] text-white rounded-lg font-semibold hover:bg-[#2e8694] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span v-if="isSubmitting">Mengirim...</span>
              <span v-else>Kirim Bukti Kehadiran</span>
              <Send class="w-4 h-4" v-if="!isSubmitting" />
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Upload,
  X,
  FileText,
  Send,
} from "lucide-vue-next";
import Navbar from "@/components/layout/navbar.vue";
import { getSchedules, submitAttendance as sendAttendance } from "@/services/studentService";
import { notify } from "@/utils/dialog";
import { formatFileSize, validateProofFile } from "@/utils/file";
import { formatDateWithDay, formatTime } from "@/utils/format";

const router = useRouter();
const route = useRoute();
const fileInput = ref(null);

const isLoading = ref(true);
const isSubmitting = ref(false);
const isDragging = ref(false);

const scheduleInfo = ref({});
const formData = ref({ notes: "", file: null });

const previewUrl = ref(null);
const fileName = ref("");
const fileSize = ref("");
const fileType = ref("");

const goBack = () => router.push("/student/schedule");

onMounted(async () => {
  try {
    const schedules = await getSchedules();
    const schedule = schedules.find((s) => s.id === Number(route.params.scheduleId));
    if (!schedule) throw new Error("Jadwal tidak ditemukan.");
    scheduleInfo.value = {
      id: schedule.id,
      tutorId: schedule.tutor_id,
      subject: schedule.subject_name,
      tutorName: schedule.tutor_name,
      date: formatDateWithDay(schedule.date),
      time: formatTime(schedule.schedule_time),
    };
    isLoading.value = false;
  } catch (error) {
    await notify(error.message, "error");
    goBack();
  }
});

const processFile = (file) => {
  if (!file) return;
  const problem = validateProofFile(file);
  if (problem) {
    notify(problem, "warning");
    return;
  }
  formData.value.file = file;
  fileName.value = file.name;
  fileSize.value = formatFileSize(file.size);
  fileType.value = file.type === "application/pdf" ? "pdf" : "image";
  previewUrl.value = fileType.value === "pdf" ? "pdf" : URL.createObjectURL(file);
};

const handleFileSelect = (event) => processFile(event.target.files[0]);
const handleFileDrop = (event) => {
  isDragging.value = false;
  processFile(event.dataTransfer.files[0]);
};

const removeFile = () => {
  formData.value.file = null;
  previewUrl.value = null;
  if (fileInput.value) fileInput.value.value = "";
};

const submitAttendance = async () => {
  const { notes, file } = formData.value;
  if (!notes && !file) {
    notify("Isi catatan atau upload bukti kehadiran.", "warning");
    return;
  }
  isSubmitting.value = true;
  try {
    const body = new FormData();
    if (notes) body.append("notes", notes);
    if (file) body.append("proof_document", file);
    await sendAttendance(scheduleInfo.value.id, body);
    await notify("Bukti kehadiran berhasil dikirim!", "success");
    const { tutorId, tutorName, subject } = scheduleInfo.value;
    if (tutorId) {
      router.push({
        name: "ReviewPage",
        params: { tutorId },
        query: { name: tutorName, subject },
      });
    } else {
      goBack();
    }
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSubmitting.value = false;
  }
};
</script>
