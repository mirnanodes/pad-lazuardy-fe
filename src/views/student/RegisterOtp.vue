<template>
  <div class="auth-wrap" :style="{ backgroundImage: `url(${hero})` }">
    <div class="login-panel">
      <div class="logo">
        <img :src="logo" alt="Bimbel Lazuardy" />
      </div>

      <div class="text-center space-y-3 mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#41a6c2]/10 mb-2">
          <svg class="w-8 h-8 text-[#41a6c2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">Verifikasi OTP</h1>
        <p class="text-sm text-gray-500 leading-relaxed">
          Kode 4 digit telah dikirim ke<br/>
          <span class="font-medium text-[#41a6c2]">{{ targetEmail || "email Anda" }}</span>
        </p>
      </div>

      <div class="mt-2">
        <div class="flex items-center justify-center gap-4">
          <input
            v-for="(d, i) in OTP_LENGTH"
            :key="i"
            ref="boxes"
            type="text"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="1"
            class="h-16 w-16 rounded-xl border border-gray-300 text-center text-2xl font-semibold outline-none focus:ring-2 focus:ring-[#41a6c2]/50 focus:border-[#41a6c2] transition-all bg-white/70 backdrop-blur-sm"
            :aria-label="`Digit ${i + 1}`"
            v-model="digits[i]"
            @input="onInput(i)"
            @keydown.backspace.prevent="onBackspace(i)"
            @paste.prevent="onPaste"
          />
        </div>

        <div class="mt-8 space-y-4">
          <button
            class="btn-primary w-full"
            :disabled="busy || !canVerify"
            @click="verifyOtp"
          >
            {{ busy ? "Memverifikasi..." : "Verifikasi Kode" }}
          </button>

          <div class="text-center">
            <p class="text-sm text-gray-500 mb-2">Belum menerima kode?</p>
            <button
              class="text-[#41a6c2] font-medium text-sm hover:underline disabled:opacity-50 disabled:no-underline"
              :disabled="busy || cooldown > 0"
              @click="sendOtp"
            >
              <span v-if="cooldown > 0">Kirim ulang dalam {{ cooldown }}s</span>
              <span v-else>Kirim Ulang Kode</span>
            </button>
          </div>

          <div v-if="msg || err" class="p-3 rounded-lg text-sm text-center" :class="err ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'">
            {{ err || msg }}
          </div>
        </div>

        <div class="mt-8 pt-6 border-t border-gray-200 flex justify-between">
          <button @click="handleBack" class="text-sm text-gray-500 hover:text-gray-800 font-medium transition-colors">
            &larr; Kembali
          </button>
          <button @click="handleSubmit" :disabled="!verified || busy" class="text-sm text-[#41a6c2] hover:text-[#2e8694] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Lanjut &rarr;
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useRegisterStore } from "@/stores/registerStore";
import { OTP_LENGTH, useRegisterOtp } from "@/composables/useRegisterOtp";
import hero from "@/assets/hero.webp";
import logo from "@/assets/logo.svg";

const router = useRouter();
const register = useRegisterStore();
const targetEmail = computed(() => register.form.email);

const handleBack = () => router.push("/student/register");
const handleSubmit = () => router.push("/student/register-lanjutan");

const {
  boxes, digits, busy, msg, err, verified, cooldown, canVerify,
  onInput, onBackspace, onPaste, sendOtp, verifyOtp,
} = useRegisterOtp(() => register.form.email, () => setTimeout(handleSubmit, 1000));

onMounted(() => {
  // Password tidak disimpan di browser, jadi pendaftaran diulang jika halaman dimuat ulang
  if (!register.form.password) router.replace("/student/register");
});
</script>

<style scoped>
/* ── Full-screen background ── */
.auth-wrap {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center; /* Membawa ke tengah vertikal */
  justify-content: center; /* Membawa ke tengah horizontal */
  padding: 20px;
}

/* ── Panel Card di Tengah ── */
.login-panel {
  width: 100%;
  max-width: 480px; /* Batas lebar form */
  max-height: 90vh; /* Agar bisa discroll jika layar terlalu pendek */
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 24px; /* Membuat sudut membulat seperti card */
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  padding: 40px;
  box-sizing: border-box;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.login-panel::-webkit-scrollbar {
  display: none;
}

/* ── Elemen di dalam form (Sama seperti sebelumnya) ── */
.logo {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}
.logo img {
  width: 140px;
  height: auto;
  object-fit: contain;
}
.form-group {
  margin-bottom: 20px;
}
.password-group {
  position: relative;
}
.password-toggle {
  position: absolute;
  right: 14px;
  top: 38px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #6b7280;
  transition: color 0.2s;
}
.password-toggle:hover {
  color: #41a6c2;
}
.eye-icon {
  width: 20px;
  height: 20px;
}
.btn-primary {
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  background: #41a6c2;
  color: #fff;
  border: none;
  transition: background 0.2s;
  box-shadow: 0 4px 6px rgba(65, 166, 194, 0.2);
}
.btn-primary:hover:not(:disabled) {
  background: #2e8694;
}
.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-secondary {
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  color: #41a6c2;
  border: 1.5px solid #41a6c2;
  transition: background 0.2s;
}
.btn-secondary:hover {
  background: rgba(65, 166, 194, 0.1);
}
@media (max-width: 480px) {
  .login-panel {
    padding: 32px 24px;
  }
}
</style>