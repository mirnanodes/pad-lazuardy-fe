<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    <div class="relative z-50">
      <NavbarTutor />
    </div>

    <div class="flex flex-col flex-1">
      <!-- Header -->
      <div class="bg-[#0C447C] py-8 px-6">
        <div class="max-w-3xl mx-auto">
          <div class="flex items-center gap-4">
            <button
              @click="goBack"
              type="button"
              class="p-2 hover:bg-white/20 rounded-lg transition"
              aria-label="Kembali"
            >
              <svg
                class="w-6 h-6 text-white"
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
            <h1 class="text-3xl md:text-4xl font-black text-white tracking-tight font-heading">Edit Profil Tutor</h1>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        <!-- Form Card -->
        <div class="hifi-card p-6 sm:p-8">
          <!-- Loading State -->
          <div v-if="isLoading" class="text-center py-12">
            <div
              class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"
            ></div>
            <p class="mt-4 text-sm font-medium text-[#5a6370]">Memuat data...</p>
          </div>

          <p v-else-if="errorMessage" class="text-center py-12 text-red-600">{{ errorMessage }}</p>

          <!-- Form -->
          <form v-else class="space-y-8" @submit.prevent="handleSubmit">
            <section>
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Data Pribadi
              </h3>
              <PersonalFields :form="form" />
            </section>

            <section>
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Alamat
              </h3>
              <AddressFields :form="form" />
            </section>

            <section>
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Data Mengajar
              </h3>
              <LessonFields :lesson="form.lesson" />
            </section>

            <section>
              <h3 class="text-xl font-semibold text-[#1D9E75] mb-4 border-b pb-2">
                Data Bank
              </h3>
              <BankFields :form="form" />
            </section>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t">
              <button
                type="button"
                class="w-full sm:w-auto border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition"
                @click="goBack"
              >
                Batal
              </button>
              <button
                type="submit"
                :disabled="isSaving"
                class="w-full sm:w-auto bg-[#1D9E75] hover:bg-[#178a61] text-white px-6 py-2 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isSaving ? "Menyimpan..." : "Simpan Perubahan" }}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import NavbarTutor from "@/components/layout/navbar-tutor.vue";
import PersonalFields from "@/components/tutor/PersonalFields.vue";
import AddressFields from "@/components/tutor/AddressFields.vue";
import LessonFields from "@/components/tutor/LessonFields.vue";
import BankFields from "@/components/tutor/BankFields.vue";
import { refreshUser } from "@/services/authService";
import { getMyProfile, updateLesson, updatePersonal } from "@/services/tutorAccountService";
import { notify } from "@/utils/dialog";
import { toTutorForm, validateLesson, validatePersonal } from "@/utils/tutorForm";

const router = useRouter();
const isLoading = ref(true);
const isSaving = ref(false);
const errorMessage = ref("");
const form = ref(null);

const goBack = () => router.push("/tutor/profile-tutor");

const handleSubmit = async () => {
  const problem = validatePersonal(form.value) || validateLesson(form.value.lesson);
  if (problem) {
    notify(problem, "warning");
    return;
  }
  isSaving.value = true;
  try {
    const addressSaved = await updatePersonal(form.value);
    await updateLesson(form.value.lesson);
    await refreshUser();
    await notify(
      addressSaved
        ? "Profil berhasil diperbarui!"
        : "Profil diperbarui, tetapi perubahan alamat belum tersimpan di server.",
      addressSaved ? "success" : "warning"
    );
    goBack();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSaving.value = false;
  }
};

onMounted(async () => {
  try {
    form.value = toTutorForm(await getMyProfile());
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
