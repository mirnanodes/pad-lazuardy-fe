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

        <!-- Right: Profile -->
        <div class="flex items-center gap-3">
          <!-- Profile Button -->
          <button
            @click="handleProfileClick"
            @mouseenter="showProfileTooltip = true"
            @mouseleave="showProfileTooltip = false"
            class="relative flex items-center gap-2 p-1 rounded-full hover:bg-black/10 transition-colors"
            aria-label="Profile"
          >
            <div
              class="w-8 h-8 bg-gray rounded-full flex items-center justify-center"
            >
              <CircleUser
                :class="[
                  'transition-colors',
                  isScrolled ? 'text-[#41a6c2]' : '',
                ]"
                class="w-6 h-6"
              />
            </div>

            <!-- Profile Tooltip on Hover -->
            <transition name="fade">
              <div
                v-if="showProfileTooltip"
                class="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border p-4 z-50"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-semibold overflow-hidden"
                  >
                    <img
                      :src="tutor.photo"
                      :alt="tutor.name"
                      class="w-full h-full object-cover"
                      @error="handlePhotoError"
                    />
                  </div>
                  <div>
                    <p class="font-semibold text-gray-900">
                      {{ tutor.name }}
                    </p>
                    <p class="text-sm text-gray-500">
                      {{ tutor.email }}
                    </p>
                  </div>
                </div>
              </div>
            </transition>
          </button>
        </div>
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
import { ref } from "vue";
import { useRouter } from "vue-router";
import { CircleUser } from "lucide-vue-next";
import { useScrolled } from "@/composables/useScrolled";
import { getUser } from "@/services/session";
import { avatarUrl, photoUrl } from "@/utils/format";

const router = useRouter();
const isScrolled = useScrolled();
const navHeight = "75px";
const showProfileTooltip = ref(false);

const user = getUser();
const tutor = {
  name: user?.name || "Tutor",
  email: user?.email || "",
  photo: photoUrl(user?.profile_photo_url, user?.name),
};

const handleProfileClick = () => router.push("/tutor/profile-tutor");
const handlePhotoError = (event) => {
  event.target.onerror = null;
  event.target.src = avatarUrl(tutor.name);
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
