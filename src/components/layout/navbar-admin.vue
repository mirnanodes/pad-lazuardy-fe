<template>
  <div :style="{ '--nav-h': navHeight }">
    <!-- NAVBAR -->
    <header
      :class="[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'pt-4' : '',
      ]"
    >
      <div
        :class="[
          'transition-all duration-300 flex items-center justify-between px-6',
          isScrolled
            ? 'max-w-6xl mx-auto backdrop-blur-md shadow-lg rounded-full h-16'
            : 'max-w-full bg-white shadow-sm h-[75px]',
        ]"
      >
        <!-- Left: Logo -->
        <div class="flex items-center gap-3">
          <img
            src="@/assets/logo2.svg"
            alt="Bimbel Lazuardy"
            :class="[
              'transition-all duration-300',
              isScrolled ? 'h-8' : 'h-10',
            ]"
          />
        </div>

        <!-- Right: Logout Button -->
        <button
          @click="handleLogout"
          class="px-4 py-2 bg-[#dc2626] hover:bg-[#b91c1c] text-white rounded-lg font-medium transition text-sm shadow-md hover:shadow-lg"
        >
          Keluar
        </button>
      </div>
    </header>
    <div
      class="transition-all duration-300"
      aria-hidden="true"
      :style="{ height: isScrolled ? '80px' : 'var(--nav-h)' }"
    ></div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useScrolled } from "@/composables/useScrolled";
import { logout } from "@/services/authService";
import { confirmAction } from "@/utils/dialog";

const router = useRouter();
const isScrolled = useScrolled();
const navHeight = "75px";

const handleLogout = async () => {
  if (await confirmAction("Apakah Anda yakin ingin keluar?", "Keluar")) {
    await logout();
    router.push("/login");
  }
};
</script>

<style scoped>
/* Fade transition for profile dropdown */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
