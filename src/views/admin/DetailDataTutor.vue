<template>
  <div class="min-h-screen bg-gradient-to-br from-[#e3f2f7] to-[#f0f9fc]">
    <NavbarAdmin />

    <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        @click="goBack"
        class="flex items-center gap-2 text-gray-600 hover:text-[#41a6c2] mb-6 transition"
      >
        <ArrowLeft class="w-5 h-5" />
        <span>Kembali ke Dashboard</span>
      </button>

      <h2 class="text-3xl font-bold text-[#41a6c2] mb-8 text-center">Detail Tutor</h2>

      <div v-if="!tutor" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#41a6c2] border-t-transparent"
        ></div>
        <p class="mt-4 text-gray-600">Memuat data...</p>
      </div>

      <template v-else>
        <img
          :src="tutor.photo"
          alt=""
          class="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto mb-6"
        />

        <DetailSection title="Data Pribadi" :fields="personalFields" />
        <DetailSection title="Data Mengajar" :fields="teachingFields" />

        <DetailSection title="Riwayat Pendidikan">
          <p v-if="!tutor.education.length" class="text-sm text-gray-500">Belum ada data pendidikan</p>
          <div
            v-for="(education, index) in tutor.education"
            :key="index"
            class="flex justify-between items-start bg-gray-50 rounded-lg p-4 mb-3"
          >
            <div>
              <p class="font-semibold text-gray-800">{{ education.title }}</p>
              <p class="text-sm text-gray-600">{{ education.org }}</p>
            </div>
            <span class="text-xs text-gray-500">{{ education.period }}</span>
          </div>
        </DetailSection>

        <DetailSection title="Jadwal Mengajar">
          <p v-if="!tutor.schedules.length" class="text-sm text-gray-500">Belum ada jadwal mengajar</p>
          <div
            v-for="schedule in tutor.schedules"
            :key="schedule.day"
            class="flex justify-between bg-gray-50 rounded-lg p-4 mb-3 text-sm"
          >
            <span class="font-semibold text-gray-800">{{ schedule.dayName }}</span>
            <span class="text-gray-600">{{ schedule.slots.map((s) => s.time).join(", ") }}</span>
          </div>
        </DetailSection>

        <DetailSection title="Dokumen Pendukung">
          <div
            v-for="(label, type) in DOCUMENTS"
            :key="type"
            class="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-3 text-sm"
          >
            <span class="flex items-center gap-3 font-medium text-gray-700">
              <FileText class="w-5 h-5 text-[#41a6c2]" />
              {{ label }}
            </span>
            <a
              v-if="tutor.documents[type]"
              :href="tutor.documents[type]"
              target="_blank"
              rel="noopener"
              class="text-[#41a6c2] hover:underline font-medium"
            >
              Lihat Dokumen →
            </a>
            <span v-else class="text-gray-400">Belum ada</span>
          </div>
        </DetailSection>

        <section v-if="tutor.status === 'verify'" class="bg-white rounded-xl shadow-lg p-6 mb-6">
          <p class="text-center text-sm text-yellow-800">Menunggu Verifikasi</p>
          <div class="flex justify-center gap-3 mt-6">
            <button
              :disabled="isSaving"
              class="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition disabled:opacity-50"
              @click="handleReject"
            >
              Tolak
            </button>
            <button
              :disabled="isSaving"
              class="px-8 py-3 bg-[#41a6c2] hover:bg-[#358a9f] text-white rounded-lg font-semibold transition disabled:opacity-50"
              @click="handleApprove"
            >
              Setujui
            </button>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ArrowLeft, FileText } from "lucide-vue-next";
import NavbarAdmin from "@/components/layout/navbar-admin.vue";
import DetailSection from "@/components/admin/DetailSection.vue";
import { approveTutor, getTutorApplication, rejectTutor } from "@/services/adminService";
import { confirmAction, notify } from "@/utils/dialog";
import { capitalize, formatGender, formatRupiah } from "@/utils/format";

const DOCUMENTS = { cv: "CV", ktp: "KTP", ijazah: "Ijazah" };

const route = useRoute();
const router = useRouter();

const tutor = ref(null);
const isSaving = ref(false);

const personalFields = computed(() => {
  const t = tutor.value;
  return [
    { label: "Nama Lengkap", value: t.name },
    { label: "Email", value: t.email },
    { label: "Jenis Kelamin", value: formatGender(t.gender) },
    { label: "No. Telepon", value: t.phone },
  ];
});
const teachingFields = computed(() => {
  const t = tutor.value;
  return [
    { label: "Tentang Tutor", value: t.description, wide: true },
    { label: "Mata Pelajaran", value: t.subjects.join(", ") },
    { label: "Keahlian", value: t.qualification.join(", ") },
    { label: "Pengalaman Mengajar", value: t.experience },
    { label: "Organisasi", value: [t.organization].flat().join(", ") },
    { label: "Metode Pembelajaran", value: capitalize(t.courseMode) },
    { label: "Harga Per Pertemuan", value: t.price && formatRupiah(t.price) },
  ];
});

const goBack = () => router.push("/admin/dashboard");

async function review(action, question, successMessage) {
  if (!(await confirmAction(question, "Konfirmasi"))) return;
  isSaving.value = true;
  try {
    await action(tutor.value.id);
    await notify(successMessage, "success");
    goBack();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSaving.value = false;
  }
}
const handleApprove = () =>
  review(approveTutor, `Setujui tutor ${tutor.value.name}?`, "Tutor berhasil disetujui!");
const handleReject = () =>
  review(rejectTutor, `Tolak tutor ${tutor.value.name}?`, "Tutor berhasil ditolak.");

onMounted(async () => {
  try {
    tutor.value = await getTutorApplication(route.query.id);
  } catch (error) {
    await notify(error.message, "error");
    goBack();
  }
});
</script>
