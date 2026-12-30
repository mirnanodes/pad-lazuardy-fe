<template>
  <div :style="{ '--nav-h': navHeight }">

    <!-- NAVBAR -->
    <header class="lz-navbar-wrap">
      <div class="lz-navbar">

        <!-- Left: Logo -->
        <div class="lz-navbar-left">
          <img
            src="@/assets/logo2.svg"
            alt="Bimbel Lazuardy"
            class="lz-logo-img"
          />
        </div>

        <!-- Right: Notification + Profile -->
        <div class="lz-navbar-right">

          <!-- Notification Button -->
          <button
            @click.stop="toggleNotification"
            class="lz-nav-btn"
            aria-label="Notifications"
          >
            <Bell class="lz-nav-icon" />
            <span v-if="notificationCount > 0" class="lz-notif-dot"></span>
          </button>

          <!-- Profile Button -->
          <button
            @click="handleProfileClick"
            @mouseenter="showProfileTooltip = true"
            @mouseleave="showProfileTooltip = false"
            class="lz-profile-btn"
            aria-label="Profile"
          >
            <div class="lz-avatar-circle">
              <img
                v-if="student.photo"
                :src="student.photo"
                :alt="student.name"
                class="lz-avatar-img"
                @error="handlePhotoError"
              />
              <span v-else class="lz-avatar-initial">
                {{ student.name.charAt(0).toUpperCase() }}
              </span>
            </div>
            <div class="lz-profile-text">
              <span class="lz-profile-name">{{ student.name }}</span>
              <span class="lz-profile-role">Siswa</span>
            </div>
            <svg class="lz-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>

            <!-- Profile Tooltip on Hover -->
            <transition name="lz-fade">
              <div v-if="showProfileTooltip" class="lz-profile-tooltip">
                <div class="lz-tooltip-content">
                  <div class="lz-tooltip-avatar">
                    <img
                      v-if="student.photo"
                      :src="student.photo"
                      :alt="student.name"
                      class="lz-avatar-img"
                      @error="handlePhotoError"
                    />
                    <span v-else class="lz-tooltip-initial">
                      {{ student.name.charAt(0).toUpperCase() }}
                    </span>
                  </div>
                  <div class="lz-tooltip-info">
                    <p class="lz-tooltip-name">{{ student.name }}</p>
                    <p class="lz-tooltip-email">{{ student.email }}</p>
                  </div>
                </div>
              </div>
            </transition>
          </button>

        </div>
      </div>
    </header>

    <!-- Spacer — sama tinggi navbar -->
    <div class="lz-spacer" aria-hidden="true"></div>

    <!-- LEFT SIDEBAR Component -->
    <SidebarLeft />

    <!-- RIGHT SIDEBAR (Notifications) Component -->
    <SidebarRight
      :isOpen="notificationOpen"
      @close="closeNotification"
      @update-count="fetchNotificationCount"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Bell } from "lucide-vue-next";
import SidebarLeft from "./sidebar-left.vue";
import SidebarRight from "./sidebar-right.vue";
import { getUnreadCount } from "@/services/notificationService";
import { getUser } from "@/services/session";
import { storageUrl } from "@/utils/format";

const router = useRouter();

const navHeight = "75px";
const notificationOpen = ref(false);
const showProfileTooltip = ref(false);
const notificationCount = ref(0);

const user = getUser();
const student = ref({
  name: user?.name || "User",
  email: user?.email || "",
  photo: storageUrl(user?.profile_photo_url),
});

const fetchNotificationCount = async () => {
  try {
    notificationCount.value = await getUnreadCount();
  } catch {
    notificationCount.value = 0;
  }
};

const toggleNotification = () => {
  notificationOpen.value = !notificationOpen.value;
};
const closeNotification = () => {
  notificationOpen.value = false;
};
const handleProfileClick = () => router.push("/student/profile-student");
const handlePhotoError = () => {
  student.value.photo = "";
};

onMounted(fetchNotificationCount);
</script>

<style scoped>
/*
  ─────────────────────────────────────────────────────────────
  Scroll-driven — Navbar full-width dengan animasi shadow + radius

  Posisi navbar tetap full-width:
    Scroll 0   → border-radius: 0; box-shadow: none
    Scroll 60px → border-radius: 0 0 16px 16px; box-shadow
  ─────────────────────────────────────────────────────────────
*/

/* ── Animasi (Hanya memunculkan shadow & efek blur saat scroll) ── */
@keyframes lz-nav-shadow {
  from {
    box-shadow: none;
    background: rgba(255, 255, 255, 1);
  }
  to {
    box-shadow: 0 10px 30px rgba(12, 68, 124, 0.15);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
  }
}

/* ── Animasi Ukuran & Posisi Wrapper ── */
@keyframes lz-nav-float {
  0% {
    top: 0;
    width: 100%;
    max-width: 100%;
  }
  100% {
    top: 20px;
    width: 95%;
    max-width: 1300px;
  }
}

/* ── Animasi Visual Navbar ── */
@keyframes lz-nav-style {
  0% {
    background: rgba(255, 255, 255, 1);
    border-radius: 0;
    /* Saat full-width, garis Navy hanya ada di bawah agar tidak aneh di tepi layar */
    border: 1.5px solid transparent; 
    border-bottom: 1.5px solid #0C447C;
    box-shadow: none;
    backdrop-filter: blur(0px);
  }
  100% {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    /* Saat mengambang, garis Navy mengelilingi seluruh kotak */
    border: 1.5px solid #0C447C;
    box-shadow: 0 10px 30px rgba(12, 68, 124, 0.15);
    backdrop-filter: blur(12px);
  }
}

/* ── Wrapper ──────────────────────────────────────────────── */
.lz-navbar-wrap {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 50;
  margin: 0 auto;

  /* Menjalankan animasi penyusutan lebar & posisi top */
  animation: lz-nav-float linear both;
  animation-timeline: scroll(root);
  animation-range: 0px 60px;
}

/* ── Navbar bar ───────────────────────────────────────────── */
.lz-navbar {
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;

  /* Menjalankan animasi efek kaca, garis tepi, dan sudut melengkung */
  animation: lz-nav-style linear both;
  animation-timeline: scroll(root);
  animation-range: 0px 60px;
}

/* ── Left: Logo ───────────────────────────────────────────── */
.lz-navbar-left {
  display: flex;
  align-items: center;
}

.lz-logo-img {
  height: 40px;
  width: auto;
  display: block;
  object-fit: contain;
}

/* ── Right: actions ───────────────────────────────────────── */
.lz-navbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* ── Notification button ──────────────────────────────────── */
.lz-nav-btn {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
  flex-shrink: 0;
}

.lz-nav-btn:hover {
  background: #EEF2F7;
  border-color: rgba(12, 68, 124, 0.15);
}

.lz-nav-icon {
  width: 22px;
  height: 22px;
  color: #5a6370;
}

.lz-notif-dot {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 8px;
  height: 8px;
  background: #D85A30;
  border-radius: 50%;
  border: 2px solid white;
}

/* ── Profile button ───────────────────────────────────────── */
.lz-profile-btn {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 7px;
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: white;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}

.lz-profile-btn:hover {
  background: #EEF2F7;
  border-color: rgba(12, 68, 124, 0.2);
}

.lz-avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #1D9E75;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.lz-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lz-avatar-initial {
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  font-weight: 900;
  color: white;
}

.lz-profile-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
}

.lz-profile-name {
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  font-weight: 800;
  color: #1a2332;
  white-space: nowrap;
  line-height: 1.2;
}

.lz-profile-role {
  font-family: 'DM Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #9ba3ab;
  line-height: 1.2;
}

.lz-chevron {
  width: 16px;
  height: 16px;
  color: #9ba3ab;
  flex-shrink: 0;
}

/* ── Profile tooltip ──────────────────────────────────────── */
.lz-profile-tooltip {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 256px;
  background: white;
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
  padding: 16px;
  z-index: 100;
  cursor: default;
}

.lz-tooltip-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;
}

.lz-tooltip-spinner {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid #EEF2F7;
  border-top-color: #1D9E75;
  animation: lz-spin 0.7s linear infinite;
}

@keyframes lz-spin {
  to { transform: rotate(360deg); }
}

.lz-tooltip-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.lz-tooltip-avatar {
  width: 48px;
  height: 48px;
  border-radius: 13px;
  background: #1D9E75;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.lz-tooltip-initial {
  font-family: 'Nunito', sans-serif;
  font-size: 20px;
  font-weight: 900;
  color: white;
}

.lz-tooltip-info {
  min-width: 0;
  flex: 1;
}

.lz-tooltip-name {
  font-family: 'Nunito', sans-serif;
  font-size: 16px;
  font-weight: 800;
  color: #1a2332;
  margin-bottom: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lz-tooltip-email {
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  color: #9ba3ab;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Spacer ───────────────────────────────────────────────── */
.lz-spacer {
  height: 72px;
  margin-left: 0;
}

/* ── Fallback ─────────────────────────────────────────────── */
@supports not (animation-timeline: scroll()) {
  .lz-navbar-wrap {
    animation: none;
    left: 0;
    top: 0;
    right: 0;
    border-radius: 0;
  }
}

/* ── Tooltip fade ─────────────────────────────────────────── */
.lz-fade-enter-active,
.lz-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.lz-fade-enter-from,
.lz-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
