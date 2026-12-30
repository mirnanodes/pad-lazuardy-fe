<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
      <div v-if="loading" class="space-y-4">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41a6c2] mx-auto"
        ></div>
        <p class="text-lg font-semibold text-gray-700">
          Memproses autentikasi...
        </p>
      </div>

      <div v-if="error" class="space-y-4">
        <div class="text-red-500 text-5xl">⚠️</div>
        <p class="text-lg font-semibold text-red-600">{{ error }}</p>
        <button
          @click="goToLogin"
          class="mt-4 px-6 py-2 bg-[#41a6c2] text-white rounded-lg hover:bg-[#358a9f] transition"
        >
          Kembali ke Login
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { startSession } from "@/services/authService";
import { homePathFor } from "@/services/session";

const route = useRoute();
const router = useRouter();
const loading = ref(true);
const error = ref("");

const ONBOARDING_ROUTES = { NEEDS_ROLE: "ChooseRole", NEEDS_OTP: "VerifyOtp" };

onMounted(async () => {
  const { token, status, t, role } = route.query;
  try {
    if (ONBOARDING_ROUTES[status] && t) {
      router.replace({ name: ONBOARDING_ROUTES[status], query: { t, role } });
      return;
    }
    if (!token) throw new Error("Parameter autentikasi tidak valid.");

    const user = await startSession(token);
    router.replace(
      user.role && user.role !== "undefined"
        ? homePathFor(user)
        : { name: "ChooseRole", query: { t: token } }
    );
  } catch (err) {
    error.value = err.message;
    loading.value = false;
  }
});

const goToLogin = () => router.push("/login");
</script>
