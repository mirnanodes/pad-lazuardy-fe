<template>
  <div class="min-h-screen bg-gray-50">
    <Navbar />

    <div class="lz-main-wrapper">
      <div class="max-w-3xl mx-auto px-4 py-8">
        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-12">
          <div
            class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#41a6c2] border-t-transparent"
          ></div>
          <p class="mt-4 text-gray-600">Memuat data tutor...</p>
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
              Kembali
            </button>
            <h1 class="text-3xl font-bold text-gray-800 mb-2">Beri Review</h1>
            <p class="text-gray-600">
              Bagikan pengalaman belajar Anda dengan tutor ini
            </p>
          </div>

          <!-- Tutor Info Card -->
          <div
            class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6"
          >
            <div class="flex items-center gap-4">
              <img
                :src="tutorInfo.photo"
                :alt="tutorInfo.name"
                class="w-16 h-16 rounded-full object-cover border-2 border-[#41a6c2]"
              />
              <div>
                <h2 class="text-xl font-semibold text-gray-800">
                  {{ tutorInfo.name }}
                </h2>
                <p class="text-sm text-gray-600">{{ tutorInfo.subject }}</p>
              </div>
            </div>
          </div>

          <!-- Review Form -->
          <div
            class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6"
          >
            <!-- Rating -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-3">
                Rating <span class="text-red-500">*</span>
              </label>
              <div class="flex gap-2">
                <button
                  v-for="star in 5"
                  :key="star"
                  @click="formData.rating = star"
                  type="button"
                  class="transition-transform hover:scale-110"
                >
                  <Star
                    :class="[
                      'w-10 h-10',
                      star <= formData.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300',
                    ]"
                  />
                </button>
              </div>
              <p class="mt-2 text-sm text-gray-500" v-if="formData.rating > 0">
                {{ ratingText }}
              </p>
            </div>

            <!-- Aspek penilaian -->
            <div class="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div v-for="(label, aspect) in ASPECTS" :key="aspect">
                <label :for="aspect" class="block text-sm font-medium text-gray-700 mb-2">
                  {{ label }} <span class="text-red-500">*</span>
                </label>
                <select
                  :id="aspect"
                  v-model="formData.aspects[aspect]"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2] focus:border-transparent"
                >
                  <option value="" disabled>Pilih penilaian</option>
                  <option v-for="level in REVIEW_LEVELS" :key="level" :value="level">
                    {{ capitalize(level) }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Comment -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Ulasan <span class="text-red-500">*</span>
              </label>
              <textarea
                v-model="formData.comment"
                rows="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#41a6c2] focus:border-transparent"
                placeholder="Ceritakan pengalaman belajar Anda dengan tutor ini..."
                maxlength="1000"
              ></textarea>
              <p class="mt-1 text-xs text-gray-400 text-right">
                {{ formData.comment.length }}/1000 karakter
              </p>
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
              @click="submitReview"
              :disabled="isSubmitting || !isFormValid"
              class="px-6 py-3 bg-[#41a6c2] text-white rounded-lg font-semibold hover:bg-[#2e8694] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span v-if="isSubmitting">Mengirim...</span>
              <span v-else>Kirim Review</span>
              <Send class="w-4 h-4" v-if="!isSubmitting" />
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ArrowLeft, Star, Send } from "lucide-vue-next";
import Navbar from "@/components/layout/navbar.vue";
import { REVIEW_LEVELS, submitReview as sendReview } from "@/services/studentService";
import { getTutorProfile } from "@/services/tutorService";
import { notify } from "@/utils/dialog";
import { capitalize } from "@/utils/format";

const router = useRouter();
const route = useRoute();
const tutorId = Number(route.params.tutorId);

const isLoading = ref(true);
const isSubmitting = ref(false);
const tutorInfo = ref({ name: "", photo: "", subject: "" });

const ASPECTS = {
  quality: "Penguasaan materi",
  delivery: "Cara menyampaikan",
  attitude: "Sikap",
  benefit: "Manfaat untuk belajar",
};

const formData = ref({
  rating: 0,
  comment: "",
  aspects: { quality: "", delivery: "", attitude: "", benefit: "" },
});

const ratingText = computed(
  () => capitalize(REVIEW_LEVELS[5 - formData.value.rating])
);

const isFormValid = computed(() => {
  const { rating, comment, aspects } = formData.value;
  return rating > 0 && comment.trim() !== "" && Object.values(aspects).every(Boolean);
});

const goBack = () => router.push("/student/schedule");

const submitReview = async () => {
  isSubmitting.value = true;
  try {
    const { rating, comment, aspects } = formData.value;
    await sendReview({ tutorId, rate: rating, review: comment.trim(), aspects });
    await notify("Review berhasil dikirim! Terima kasih atas masukan Anda.", "success");
    goBack();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(async () => {
  try {
    const tutor = await getTutorProfile(tutorId);
    tutorInfo.value = {
      name: tutor.name,
      photo: tutor.photo,
      subject: route.query.subject || tutor.subjects.join(", "),
    };
    isLoading.value = false;
  } catch (error) {
    await notify(error.message, "error");
    goBack();
  }
});
</script>
