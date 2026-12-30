<template>
  <div class="container-center bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-xl">
      <!-- Header -->
      <div class="text-center space-y-3 mb-8">
        <h1 class="text-2xl md:text-3xl font-semibold text-teal-600">
          Verifikasi Kode OTP
        </h1>
        <p class="text-gray-600">
          Kode dikirim ke
          <span class="font-medium text-gray-800">{{
            targetEmail || "email Anda"
          }}</span
          >. Masukkan 4 digit untuk melanjutkan.
        </p>
      </div>

      <!-- OTP Boxes -->
      <div class="mt-8">
        <div class="flex items-center justify-center gap-6">
          <input
            v-for="(d, i) in digits"
            :key="i"
            ref="boxes"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="1"
            class="h-14 w-14 md:h-16 md:w-16 rounded-lg border border-gray-300 text-center text-2xl outline-none focus:border-teal-500"
            v-model="digits[i]"
            @input="onInput(i)"
            @keydown.backspace.prevent="onBackspace(i)"
            @paste.prevent="onPaste"
          />
        </div>

        <p class="text-center text-xs text-gray-500 mt-6">Waktu 1–2 menit</p>

        <!-- Actions -->
        <div class="mt-6 space-y-3">
          <button
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium py-3 rounded-lg disabled:opacity-60"
            :disabled="busy || code.length !== 4"
            @click="verifyOtp"
          >
            Verifikasi
          </button>

          <button
            class="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium py-3 rounded-lg disabled:opacity-60"
            :disabled="busy || cooldown > 0"
            @click="sendOtp"
          >
            <span v-if="cooldown > 0">Kirim Lagi ({{ cooldown }}s)</span>
            <span v-else>Kirim Lagi</span>
          </button>

          <p v-if="msg" class="text-center text-green-600 text-sm">{{ msg }}</p>
          <p v-if="err" class="text-center text-red-600 text-sm">{{ err }}</p>
        </div>

        <!-- Next Button -->
        <div class="mt-8 flex justify-between">
          <button
            @click="handleBack"
            class="border border-teal-500 text-teal-500 hover:bg-teal-50 px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Kembali
          </button>
          <button
            @click="handleSubmit"
            :disabled="!verified || busy"
            class="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Selanjutnya
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useRegisterTutorStore } from "@/stores/registerStore";
import { useRegisterOtp } from "@/composables/useRegisterOtp";

const router = useRouter();
const register = useRegisterTutorStore();
const targetEmail = computed(() => register.form.email);

const handleBack = () => router.push("/tutor/register");
const handleSubmit = () => router.push("/tutor/register-lanjutan");

const {
  boxes, digits, busy, msg, err, verified, cooldown, code,
  onInput, onBackspace, onPaste, sendOtp, verifyOtp,
} = useRegisterOtp(() => register.form.email);

onMounted(() => {
  // Password tidak disimpan di browser, jadi pendaftaran diulang jika halaman dimuat ulang
  if (!register.form.password) router.replace("/tutor/register");
});
</script>
