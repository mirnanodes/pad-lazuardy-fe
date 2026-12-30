<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    <div class="relative z-50">
      <NavbarTutor />
    </div>

    <div class="flex flex-col flex-1">
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        <!-- Header with Back Button -->
        <div class="mb-8">
          <button
            @click="goBack"
            class="flex items-center gap-2 text-[#5a6370] hover:text-[#0C447C] font-bold text-sm mb-6 transition-colors w-fit"
          >
            <ArrowLeft class="w-5 h-5" />
            Kembali ke Dashboard
          </button>

          <h1 class="text-3xl md:text-4xl font-black text-[#1a2332] tracking-tight font-heading mb-2">
            Ajuan Belajar
          </h1>
          <p class="text-sm font-medium text-[#5a6370]">
            Daftar permintaan belajar dari siswa yang menunggu konfirmasi Anda
          </p>
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-black/5 shadow-sm">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"></div>
          <p class="mt-5 text-xs font-bold text-[#5a6370] uppercase tracking-widest">Memuat ajuan belajar...</p>
        </div>

        <div v-else-if="errorMessage" class="hifi-card p-16 text-center">
          <p class="text-sm font-medium text-[#5a6370] mb-5">{{ errorMessage }}</p>
          <button
            @click="loadLearningRequests"
            class="px-6 py-3 bg-[#1D9E75] text-white rounded-lg font-bold hover:bg-[#0F6E56]"
          >
            Coba Lagi
          </button>
        </div>

        <!-- Student Request Cards -->
        <div v-else class="space-y-6">
          <div
            v-for="student in students"
            :key="student.id"
            class="hifi-card p-6 hover:shadow-lg transition-all"
          >
            <div class="flex flex-col md:flex-row gap-6">
              <!-- Student Photo -->
              <div class="flex-shrink-0">
                <img
                  :src="student.photo"
                  :alt="student.name"
                  @error="(event) => usePlaceholderPhoto(event, student.name)"
                  class="w-24 h-24 rounded-xl object-cover border-4 border-white shadow-md"
                />
              </div>

              <!-- Student Info -->
              <div class="flex-1">
                <h3 class="text-xl font-black text-[#1a2332] font-heading mb-3">
                  {{ student.name }}
                </h3>

                <div class="space-y-2.5 text-sm">
                  <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 bg-[#E1F5EE] rounded-lg flex items-center justify-center">
                      <BookOpen class="w-5 h-5 text-[#1D9E75]" />
                    </div>
                    <span class="font-bold text-[#1a2332]">{{ student.subject }}</span>
                  </div>

                  <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 bg-[#E6F1FB] rounded-lg flex items-center justify-center">
                      <Calendar class="w-5 h-5 text-[#185FA5]" />
                    </div>
                    <span class="font-medium text-[#5a6370]">{{ student.schedule }}</span>
                  </div>

                  <div class="flex items-center gap-2.5">
                    <div class="w-10 h-10 bg-[#FAEEDA] rounded-lg flex items-center justify-center">
                      <Clock class="w-5 h-5 text-[#EF9F27]" />
                    </div>
                    <span class="font-medium text-[#5a6370]">{{ student.time }}</span>
                  </div>

                  <div v-if="student.phone" class="flex items-center gap-2.5">
                    <div class="w-10 h-10 bg-[#EEF2F7] rounded-lg flex items-center justify-center">
                      <Phone class="w-5 h-5 text-[#0C447C]" />
                    </div>
                    <span class="font-medium text-[#5a6370]">{{ student.phone }}</span>
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="flex md:flex-col gap-3 justify-end items-end">
                <button
                  @click="handleReject(student)"
                  :disabled="processing === student.id"
                  class="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-50 transition-all w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ processing === student.id ? "Memproses..." : "Tolak" }}
                </button>
                <button
                  @click="handleAccept(student)"
                  :disabled="processing === student.id"
                  class="px-6 py-3 bg-[#1D9E75] text-white rounded-lg font-bold hover:bg-[#0F6E56] transition-all shadow-md w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ processing === student.id ? "Memproses..." : "Terima" }}
                </button>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            v-if="students.length === 0"
            class="hifi-card p-16 text-center"
          >
            <div class="w-20 h-20 bg-[#EEF2F7] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Inbox class="w-10 h-10 text-[#9ba3ab]" />
            </div>
            <h3 class="text-xl font-black text-[#1a2332] font-heading mb-2">
              Belum ada ajuan belajar
            </h3>
            <p class="text-sm font-medium text-[#5a6370]">
              Ajuan belajar dari siswa akan muncul di sini
            </p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { ArrowLeft, BookOpen, Calendar, Clock, Phone, Inbox } from "lucide-vue-next";
import NavbarTutor from "@/components/layout/navbar-tutor.vue";
import {
  acceptLearningRequest,
  getTutorDashboard,
  rejectLearningRequest,
} from "@/services/tutorAccountService";
import { confirmAction, notify } from "@/utils/dialog";
import { avatarUrl } from "@/utils/format";
import { pendingRequests } from "@/utils/tutorSchedule";

const router = useRouter();
const isLoading = ref(true);
const errorMessage = ref("");
const processing = ref(null);
const students = ref([]);

const loadLearningRequests = async () => {
  isLoading.value = true;
  errorMessage.value = "";
  try {
    const { taken_schedules: schedules } = await getTutorDashboard();
    students.value = pendingRequests(schedules);
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

const goBack = () => router.push("/tutor/dashboard");

async function respond(student, action, verb) {
  const question = `Yakin ingin ${verb} ajuan belajar dari ${student.name}?`;
  if (!(await confirmAction(question, "Konfirmasi Ajuan"))) return;
  processing.value = student.id;
  try {
    await action(student.id);
    students.value = students.value.filter(({ id }) => id !== student.id);
    notify(`Berhasil ${verb} ajuan dari ${student.name}.`, "success");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    processing.value = null;
  }
}

const handleAccept = (student) => respond(student, acceptLearningRequest, "menerima");
const handleReject = (student) => respond(student, rejectLearningRequest, "menolak");

const usePlaceholderPhoto = (event, name) => {
  event.target.onerror = null;
  event.target.src = avatarUrl(name);
};

onMounted(loadLearningRequests);
</script>

<style scoped>
</style>
