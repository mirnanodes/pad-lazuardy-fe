<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    <div class="relative z-50">
      <NavbarTutor />
    </div>

    <div class="flex flex-col flex-1">
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        
        <div v-if="isLoading" class="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-black/5 shadow-sm">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"></div>
          <p class="mt-5 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Memuat data dashboard...</p>
        </div>

        <template v-else>
          
          <header class="mb-8">
            <h1 class="text-3xl md:text-4xl font-black text-[#1a2332] font-heading tracking-tight mb-2">
              Dashboard Tutor
            </h1>
            <p class="text-sm font-medium text-[#5a6370]">
              Ringkasan aktivitas dan jadwal mengajar Anda hari ini.
            </p>
          </header>

          <p v-if="errorMessage" class="mb-6 px-5 py-3 rounded-xl bg-red-50 text-red-600 text-sm font-medium">
            {{ errorMessage }}
          </p>

          <div class="mb-8">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="hifi-card p-6 md:p-8">
                <h3 class="text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest mb-3">Total Siswa</h3>
                <p class="text-4xl font-black text-[#1D9E75] font-heading">
                  {{ totalStudents }}
                </p>
                <p class="text-xs font-medium text-[#5a6370] mt-3">Siswa yang memilih Anda</p>
              </div>
              <div class="hifi-card p-6 md:p-8">
                <h3 class="text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest mb-3">Sesi Bulan Ini</h3>
                <p class="text-4xl font-black text-[#0C447C] font-heading">
                  {{ sessionsThisMonth }}
                </p>
                <p class="text-xs font-medium text-[#5a6370] mt-3">Sesi yang diselesaikan</p>
              </div>
              <div class="hifi-card p-6 md:p-8">
                <h3 class="text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest mb-3">Jadwal Hari Ini</h3>
                <p class="text-4xl font-black text-[#EF9F27] font-heading">
                  {{ schedulesToday }}
                </p>
                <p class="text-xs font-medium text-[#5a6370] mt-3">Sesi mengajar hari ini</p>
              </div>
            </div>
          </div>

          <div class="mb-8">
            <div class="hifi-card overflow-hidden">
              <div class="px-6 py-5 border-b border-black/5 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                <h2 class="text-xl font-black text-[#1a2332] font-heading">
                  Daftar Ajuan Belajar
                </h2>
                <div class="flex items-center gap-4">
                  <button
                    @click="loadDashboard"
                    class="text-[#0C447C] hover:text-[#042C53] text-sm font-bold flex items-center gap-1.5 transition-colors"
                    :disabled="isLoading"
                  >
                    <RefreshCw class="w-4 h-4" />
                    Refresh
                  </button>
                  <router-link
                    to="/tutor/ajuan-belajar"
                    class="text-[#1D9E75] hover:text-[#0F6E56] text-sm font-bold transition-colors"
                  >
                    Lihat Semua &rarr;
                  </router-link>
                </div>
              </div>
              
              <div class="p-6 overflow-x-auto custom-scrollbar">
                <table class="min-w-full text-sm">
                  <thead class="border-b border-black/10">
                    <tr class="text-left">
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">No.</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Nama Siswa</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Mata Pelajaran</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Jadwal</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="learningRequests.length === 0">
                      <td colspan="5" class="py-12 text-center text-[#5a6370] text-sm font-medium bg-[#F4F7FB]/50 rounded-xl">
                        Belum ada ajuan belajar baru masuk.
                      </td>
                    </tr>
                    <tr
                      v-for="(request, index) in learningRequests"
                      :key="request.id"
                      class="border-b border-black/5 hover:bg-[#F4F7FB] transition-colors"
                    >
                      <td class="py-4 px-3 text-[#5a6370] font-bold">{{ index + 1 }}</td>
                      <td class="py-4 px-3 font-bold text-[#1a2332]">{{ request.name }}</td>
                      <td class="py-4 px-3 text-[#5a6370] font-medium">{{ request.subject }}</td>
                      <td class="py-4 px-3 text-[#5a6370] font-medium">{{ request.schedule }} • {{ request.time }}</td>
                      <td class="py-4 px-3 text-center">
                        <button
                          @click="viewRequestDetail(request.id)"
                          class="px-5 py-2.5 bg-[#1D9E75] hover:bg-[#0F6E56] text-white rounded-[10px] text-xs font-bold uppercase tracking-wider transition-all shadow-sm shadow-[#1D9E75]/20"
                        >
                          Tinjau
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="mb-8">
            <div class="hifi-card overflow-hidden">
              <div class="px-6 py-5 border-b border-black/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <h2 class="text-xl font-black text-[#1a2332] font-heading">
                  Jadwal Mengajar
                </h2>

                <div class="flex items-center gap-2 bg-[#F4F7FB] p-1.5 rounded-xl border border-black/5">
                  <button
                    @click="prevDay"
                    class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-[#5a6370] hover:text-[#1a2332] transition-all shadow-sm hover:shadow"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>

                  <input
                    type="date"
                    v-model="selectedDate"
                    class="bg-transparent border-none px-2 py-1 text-sm text-[#1a2332] font-bold focus:outline-none focus:ring-0 cursor-pointer"
                  />

                  <button
                    @click="nextDay"
                    class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-[#5a6370] hover:text-[#1a2332] transition-all shadow-sm hover:shadow"
                  >
                    <ChevronRight class="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div class="p-6 h-[400px] overflow-y-auto bg-white custom-scrollbar">
                <div
                  v-for="(slot, index) in schedule"
                  :key="index"
                  class="flex items-start py-4 border-b border-black/5 last:border-none"
                >
                  <div class="w-20 text-[15px] font-black text-[#5a6370] pt-4">
                    {{ slot.time }}
                  </div>

                  <div v-if="slot.session" class="flex-1">
                    <div
                      class="p-5 rounded-2xl border flex flex-col md:flex-row md:justify-between md:items-center gap-4 transition-all"
                      :class="{
                        'bg-[#E1F5EE] border-[#1D9E75]/20': slot.session.status === 'berjalan',
                        'bg-[#F4F7FB] border-black/5': ['selesai', 'terlewat', 'dibatalkan'].includes(slot.session.status),
                        'bg-[#FAEEDA] border-[#EF9F27]/20': slot.session.status === 'belum',
                      }"
                    >
                      <div>
                        <p class="text-[#1a2332] font-black text-base font-heading mb-1">
                          {{ slot.session.student }}
                        </p>
                        <p class="text-[#5a6370] text-sm font-medium flex items-center gap-2">
                          <BookOpen class="w-4 h-4 opacity-50" /> {{ slot.session.subject }}
                        </p>
                      </div>
                      <span
                        class="px-3.5 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider text-center w-fit"
                        :class="{
                          'bg-[#1D9E75] text-white shadow-sm shadow-[#1D9E75]/20': slot.session.status === 'berjalan',
                          'bg-[#EEF2F7] text-[#5a6370]': slot.session.status === 'selesai',
                          'bg-[#EF9F27] text-[#412402] shadow-sm shadow-[#EF9F27]/20': slot.session.status === 'belum',
                        }"
                      >
                        {{ slot.session.status === 'belum' ? 'Akan Datang' : slot.session.status }}
                      </span>
                    </div>
                  </div>

                  <div v-else class="flex-1">
                    <div class="h-16 border-2 border-dashed border-[#EEF2F7] rounded-2xl flex items-center px-5 text-[#9ba3ab] text-sm font-bold bg-[#fafcff]">
                      Kosong
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mb-8">
            <div class="hifi-card overflow-hidden">
              <div class="px-6 py-5 border-b border-black/5 flex justify-between items-center">
                <h2 class="text-xl font-black text-[#1a2332] font-heading">
                  Siswa Aktif
                </h2>
              </div>
              
              <div class="p-6 overflow-y-auto max-h-[350px] custom-scrollbar">
                <table class="min-w-full text-sm text-left">
                  <thead class="border-b border-black/10">
                    <tr>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Siswa</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Program</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest">Status Sesi</th>
                      <th class="pb-4 px-3 text-[11px] font-extrabold text-[#9ba3ab] uppercase tracking-widest text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="students.length === 0">
                       <td colspan="4" class="py-12 text-center text-[#5a6370] text-sm font-medium bg-[#F4F7FB]/50 rounded-xl">
                        Anda belum memiliki siswa aktif.
                      </td>
                    </tr>
                    <tr
                      v-for="student in students"
                      :key="student.packageId"
                      class="border-b border-black/5 hover:bg-[#F4F7FB] transition-colors"
                    >
                      <td class="py-4 px-3 flex items-center gap-3">
                        <img
                          :src="student.image"
                          alt="avatar"
                          class="w-10 h-10 rounded-xl object-cover border border-black/5 shadow-sm bg-slate-100"
                        />
                        <span class="font-bold text-[#1a2332] text-[15px]">{{ student.name }}</span>
                      </td>
                      <td class="py-4 px-3 text-[#5a6370] font-medium">{{ student.subject }}</td>
                      <td class="py-4 px-3">
                        <span class="flex items-center gap-2">
                           <span
                            class="px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider"
                            :class="student.active ? 'bg-[#E1F5EE] text-[#0F6E56]' : 'bg-[#fee2e2] text-[#dc2626]'"
                          >
                            {{ student.active ? "Aktif" : "Habis" }}
                          </span>
                          <span class="text-xs font-bold text-[#5a6370]">({{ student.remaining_session }} Sesi)</span>
                        </span>
                      </td>
                      <td class="py-4 px-3 text-center">
                        <button
                          @click="viewAttendance(student.id)"
                          class="px-5 py-2.5 bg-[#0C447C] hover:bg-[#042C53] text-white rounded-[10px] text-xs font-bold uppercase tracking-wider transition-all shadow-sm shadow-[#0C447C]/20"
                        >
                          Absensi
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </template>
        
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { BookOpen, ChevronLeft, ChevronRight, RefreshCw } from "lucide-vue-next";
import NavbarTutor from "@/components/layout/navbar-tutor.vue";
import { getTutorDashboard, getTutorSummary } from "@/services/tutorAccountService";
import { parseDateOnly, photoUrl, toDateKey } from "@/utils/format";
import { daySchedule, pendingRequests } from "@/utils/tutorSchedule";
import { addDays } from "@/utils/week";

const router = useRouter();

const isLoading = ref(true);
const errorMessage = ref("");
const dashboard = ref({});
const summary = ref({});
const selectedDate = ref(toDateKey(new Date()));

const totalStudents = computed(() => summary.value.total_students ?? "-");
const sessionsThisMonth = computed(() => summary.value.completed_sessions_this_month ?? "-");
const schedulesToday = computed(() => summary.value.total_schedules_today ?? "-");

const learningRequests = computed(() => pendingRequests(dashboard.value.taken_schedules));
const schedule = computed(() =>
  daySchedule(dashboard.value.taken_schedules, selectedDate.value)
);
const students = computed(() =>
  (dashboard.value.students || []).map((student) => ({
    id: student.student_user_id,
    packageId: student.student_package_id,
    name: student.student_name || "-",
    subject: student.subject_name || "-",
    active: student.remaining_session > 0,
    image: photoUrl(student.student_photo, student.student_name),
    remaining_session: student.remaining_session,
  }))
);

const loadDashboard = async () => {
  isLoading.value = true;
  errorMessage.value = "";
  // Dipisah supaya ringkasan tetap tampil walau daftar jadwal gagal dimuat
  const [summaryResult, dashboardResult] = await Promise.allSettled([
    getTutorSummary(),
    getTutorDashboard(),
  ]);
  summary.value = summaryResult.value || {};
  dashboard.value = dashboardResult.value || {};
  if (dashboardResult.status === "rejected") {
    errorMessage.value = "Jadwal, ajuan, dan daftar siswa gagal dimuat dari server.";
  } else if (summaryResult.status === "rejected") {
    errorMessage.value = "Ringkasan gagal dimuat dari server.";
  }
  isLoading.value = false;
};

const shiftDay = (days) => {
  selectedDate.value = toDateKey(addDays(parseDateOnly(selectedDate.value), days));
};
const prevDay = () => shiftDay(-1);
const nextDay = () => shiftDay(1);

const viewRequestDetail = (id) => router.push({ path: "/tutor/data-siswa", query: { id } });
const viewAttendance = (id) => router.push({ path: "/tutor/absensi-student", query: { id } });

onMounted(loadDashboard);
</script>

<style scoped>
/* SCROLLBAR CUSTOMIZATION */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #EEF2F7;
  border-radius: 8px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 8px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #9ba3ab;
}
</style>
