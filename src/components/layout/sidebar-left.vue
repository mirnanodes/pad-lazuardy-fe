<template>
  <aside class="lz-sidebar">

    <!-- Nav -->
    <nav class="lz-nav">
      <RouterLink
        v-for="item in MENU"
        :key="item.to"
        :to="item.to"
        :title="item.label"
        :class="['lz-item', route.path === item.to && 'lz-item--active']"
      >
        <div class="lz-item-icon-wrap">
          <component :is="item.icon" class="lz-item-icon" />
        </div>
        <span class="lz-label">{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- Logout -->
    <div class="lz-logout-area">
      <button @click="handleLogout" class="lz-logout-btn" title="Keluar">
        <div class="lz-item-icon-wrap">
          <LogOut class="lz-item-icon lz-logout-icon" />
        </div>
        <span class="lz-label lz-logout-label">Keluar</span>
      </button>
    </div>

  </aside>
</template>

<script setup>
import { RouterLink, useRoute, useRouter } from "vue-router";
import { LayoutDashboard, BookText, History, CalendarDays, LogOut } from "lucide-vue-next";
import { logout } from "@/services/authService";

const MENU = [
  { to: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/packages", label: "Paket Belajar", icon: BookText },
  { to: "/student/schedule", label: "Jadwal Belajar", icon: CalendarDays },
  { to: "/student/payment-history", label: "Riwayat Bayar", icon: History },
];

const route = useRoute();
const router = useRouter();

const handleLogout = async () => {
  await logout();
  router.push("/login");
};
</script>

<style scoped>
/*
  ─────────────────────────────────────────────────────────────
  CSS Scroll-driven Animation
  Scroll 0px  → Full height (menyambung dari bawah navbar ke dasar), nempel kiri.
  Scroll 60px → Jadi pulau kecil (floating), sejajar kiri dengan navbar.
  ─────────────────────────────────────────────────────────────
*/

@keyframes lz-sidebar-float {
  0% {
    top: 72px; 
    height: calc(100vh - 72px); 
    width: 260px; /* Lebar normal */
    left: 0;
    border-radius: 0;
    border-color: transparent #0C447C transparent transparent; 
    box-shadow: none;
    background: rgba(255, 255, 255, 1);
  }
  100% {
    top: 104px; 
    height: calc(100vh - 128px); 
    
    width: 70px; 
    
    left: calc(50vw - min(47.5vw, 650px)); 
    border-radius: 16px;
    border-color: #0C447C; 
    box-shadow: 0 10px 30px rgba(12, 68, 124, 0.15);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
  }
}

/* ── Sidebar shell ─────────────────────────────────────────── */
.lz-sidebar {
  position: fixed;
  z-index: 40;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  /* Posisi dasar, dipakai juga saat halaman tidak bisa digulir */
  top: 72px;
  left: 0;
  width: 260px;
  height: calc(100vh - 72px);
  background: #ffffff;
  border: 1.5px solid;
  border-color: transparent #0C447C transparent transparent;

  /* Menjalankan animasi ukuran & posisi */
  animation: lz-sidebar-float linear both;
  animation-timeline: scroll(root);
  animation-range: 0px 60px;
}

/* Di HP sidebar hanya berupa ikon */
@media (max-width: 767px) {
  .lz-sidebar {
    animation: none;
    width: 64px;
  }
  .lz-label {
    display: none;
  }
}

/* ── Nav ───────────────────────────────────────────────────── */
.lz-nav {
  flex: 1;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow: hidden;
}

.lz-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1.5px solid transparent;
  text-decoration: none;
  background: transparent;
  transition: all 0.15s;
  cursor: pointer;
  min-width: 0;
  overflow: hidden;
}

.lz-item:hover:not(.lz-item--active) {
  background: rgba(12, 68, 124, 0.05);
  border-color: #0C447C;
}

.lz-item--active {
  background: rgba(12, 68, 124, 0.08);
  border: 1.5px solid #0C447C;
}

.lz-item--active .lz-label,
.lz-item:hover:not(.lz-item--active) .lz-label {
  color: #0C447C;
  font-weight: 700;
}

/* ── Icon wrap ─────────────────────────────────────────────── */
.lz-item-icon-wrap {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.lz-item-icon {
  width: 20px;
  height: 20px;
  color: #0C447C;
  flex-shrink: 0;
}

.lz-item--active .lz-item-icon,
.lz-item:hover:not(.lz-item--active) .lz-item-icon {
  color: #0C447C;
}

/* ── Logout ─────────────────────────────────────────────────── */
.lz-logout-area {
  padding: 8px;
  border-top: 1px solid rgba(12, 68, 124, 0.1);
  flex-shrink: 0;
}

.lz-logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 10px;
  border: 1.5px solid #D85A30;
  background: transparent;
  cursor: pointer;
  transition: all 0.15s;
  overflow: hidden;
}

.lz-logout-btn:hover {
  background: rgba(216, 90, 48, 0.08);
}

.lz-logout-icon {
  color: #D85A30 !important;
}

.lz-logout-label {
  color: #D85A30 !important;
  font-weight: 600;
}
</style>
