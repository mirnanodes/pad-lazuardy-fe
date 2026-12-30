<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
      <!-- Icon -->
      <div class="mb-6">
        <div
          class="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto"
        >
          <svg
            class="w-10 h-10 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </div>
      </div>

      <!-- Title -->
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Pendaftaran Ditolak</h1>

      <!-- Message -->
      <p class="text-gray-600 mb-6">
        Maaf, pendaftaran Anda sebagai tutor telah ditolak oleh admin. Silakan
        cek email atau hubungi admin untuk informasi lebih lanjut atau coba daftar kembali.
      </p>
      <!-- Actions -->
      <div class="space-y-3">
        <a
          v-if="adminUrl"
          :href="adminUrl"
          target="_blank"
          rel="noopener"
          class="block w-full bg-[#41a6c2] hover:bg-[#358a9f] text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Hubungi Admin
        </a>

        <button
          @click="goToRegister"
          class="w-full border border-[#41a6c2] text-[#41a6c2] hover:bg-[#41a6c2]/10 px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Daftar Ulang
        </button>

        <button
          @click="goToHome"
          class="w-full text-gray-600 hover:text-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { logout } from "@/services/authService";
import { whatsappUrl } from "@/utils/format";

const router = useRouter();
const adminUrl = whatsappUrl(
  import.meta.env.VITE_ADMIN_WHATSAPP,
  "Halo, saya ingin bertanya tentang penolakan pendaftaran tutor saya"
);

async function leaveTo(path) {
  await logout();
  router.push(path);
}
const goToRegister = () => leaveTo("/tutor/register");
const goToHome = () => leaveTo("/");
</script>
