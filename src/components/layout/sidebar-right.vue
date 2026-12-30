<template>
  <transition name="slide-right">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-[60] flex justify-end"
      @click.self="close"
    >
      <!-- Overlay -->
      <div class="fixed inset-0 bg-black/50" @click="close"></div>

      <!-- Notification Sidebar Content -->
      <div
        class="relative w-full sm:w-96 bg-white h-full shadow-xl flex flex-col z-[70]"
      >
        <!-- Header -->
        <div
          class="p-4 border-b flex items-center justify-between bg-[#41a6c2] text-white"
        >
          <div class="flex items-center gap-2">
            <button @click="close" class="p-1 hover:bg-white/10 rounded">
              <svg
                class="w-5 h-5"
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
            <h2 class="text-lg font-semibold">Notifikasi</h2>
          </div>
        </div>

        <!-- Date Sections -->
        <div class="flex-1 overflow-y-auto">
          <!-- Loading State -->
          <div v-if="isLoading && currentPage === 1" class="p-8 text-center">
            <div
              class="animate-spin rounded-full h-12 w-12 border-b-2 border-[#41a6c2] mx-auto"
            ></div>
            <p class="mt-4 text-gray-500">Memuat notifikasi...</p>
          </div>

          <template v-else>
            <!-- Hari Ini -->
            <div v-if="todayNotifications.length > 0" class="mb-6">
              <div class="sticky top-0 bg-gray-50 px-4 py-2 border-b">
                <h3 class="text-sm font-semibold text-gray-600">Hari ini</h3>
              </div>
              <div class="divide-y">
                <NotificationItem
                  v-for="notif in todayNotifications"
                  :key="notif.id"
                  :notification="notif"
                  @click="handleNotificationClick(notif)"
                />
              </div>
            </div>

            <!-- Previous Dates -->
            <div
              v-for="dateGroup in groupedNotifications"
              :key="dateGroup.date"
              class="mb-6"
            >
              <div class="sticky top-0 bg-gray-50 px-4 py-2 border-b">
                <h3 class="text-sm font-semibold text-gray-600">
                  {{ dateGroup.date }}
                </h3>
              </div>
              <div class="divide-y">
                <NotificationItem
                  v-for="notif in dateGroup.items"
                  :key="notif.id"
                  :notification="notif"
                  @click="handleNotificationClick(notif)"
                />
              </div>
            </div>

            <!-- Load More Button -->
            <div v-if="currentPage < lastPage" class="p-4">
              <button
                @click="loadMore"
                :disabled="isLoading"
                class="w-full py-2 px-4 bg-[#41a6c2] text-white rounded-lg hover:bg-[#358a9f] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {{ isLoading ? "Memuat..." : "Muat Lebih Banyak" }}
              </button>
            </div>

            <!-- Empty State -->
            <div
              v-if="allNotifications.length === 0 && !isLoading"
              class="p-8 text-center text-gray-400"
            >
              <svg
                class="w-16 h-16 mx-auto mb-4 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
              <p>{{ errorMessage || "Tidak ada notifikasi" }}</p>
            </div>
          </template>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import NotificationItem from "./NotificationItem.vue";
import { getNotifications, markAsRead } from "@/services/notificationService";
import { formatDate, toDateKey } from "@/utils/format";

const props = defineProps({
  isOpen: { type: Boolean, default: false },
});
const emit = defineEmits(["close", "update-count"]);

const close = () => emit("close");

const allNotifications = ref([]);
const isLoading = ref(false);
const errorMessage = ref("");
const currentPage = ref(1);
const lastPage = ref(1);

const fetchNotifications = async (page = 1) => {
  if (isLoading.value) return;
  isLoading.value = true;
  errorMessage.value = "";
  try {
    const result = await getNotifications(page);
    allNotifications.value =
      page === 1 ? result.items : [...allNotifications.value, ...result.items];
    currentPage.value = result.currentPage;
    lastPage.value = result.lastPage;
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    isLoading.value = false;
  }
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) fetchNotifications();
  },
  { immediate: true }
);

const handleNotificationClick = async (notification) => {
  if (notification.read_at) return;
  try {
    await markAsRead(notification.id);
    notification.read_at = new Date().toISOString();
    emit("update-count");
  } catch (error) {
    errorMessage.value = error.message;
  }
};

const dateKeyOf = (notification) => toDateKey(new Date(notification.created_at));

const todayNotifications = computed(() => {
  const today = toDateKey(new Date());
  return allNotifications.value.filter((n) => dateKeyOf(n) === today);
});

const groupedNotifications = computed(() => {
  const today = toDateKey(new Date());
  const groups = {};
  for (const notification of allNotifications.value) {
    const key = dateKeyOf(notification);
    if (key !== today) (groups[key] ??= []).push(notification);
  }
  return Object.keys(groups)
    .sort()
    .reverse()
    .map((key) => ({ date: formatDate(key), items: groups[key] }));
});

const loadMore = () => fetchNotifications(currentPage.value + 1);
</script>

<style scoped>
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.3s ease;
}

.slide-right-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
