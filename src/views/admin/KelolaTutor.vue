<template>
  <div class="kelola-tutor-page">
    <NavbarAdmin />

    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Back Button -->
      <button @click="goToDashboard" class="btn-back">
        <ArrowLeft :size="20" />
        <span>Kembali</span>
      </button>

      <h1 class="page-title">Kelola Tutor</h1>

      <!-- Search Bars -->
      <div class="search-container">
        <div class="search-box">
          <Search :size="20" class="search-icon" />
          <input
            type="text"
            v-model="searchName"
            placeholder="Cari Nama Tutor"
            class="search-input"
          />
        </div>
        <div class="search-box">
          <Filter :size="20" class="search-icon" />
          <select v-model="searchSubject" class="search-select">
            <option value="">Cari Tutor Berdasarkan Mata Pelajaran</option>
            <option
              v-for="subject in subjects"
              :key="subject.id"
              :value="subject.id"
            >
              {{ subject.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Memuat data tutor...</p>
      </div>

      <!-- Tutor Cards Grid -->
      <div v-else class="tutor-grid">
        <div
          v-for="tutor in tutors"
          :key="tutor.id"
          class="tutor-card"
          @click="viewTutorDetail(tutor.id)"
        >
          <div class="tutor-header">
            <img
              :src="tutor.photo"
              :alt="tutor.name"
              class="tutor-photo"
              @error="handleImageError"
            />
            <div class="tutor-info">
              <h3 class="tutor-name">{{ tutor.name }}</h3>
              <p class="tutor-subject">{{ tutor.subjects.join(", ") || "-" }}</p>
              <p class="tutor-level">{{ tutor.levels.join(", ") }}</p>
            </div>
          </div>

          <div class="tutor-rating">
            <Star :size="16" fill="#FFD700" color="#FFD700" />
            <span class="rating-value">{{ tutor.rating }}</span>
            <span class="rating-count">({{ tutor.reviewCount }} Ulasan)</span>
          </div>

          <p class="tutor-description">{{ tutor.description }}</p>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!loading && tutors.length === 0" class="empty-state">
        <p>Tidak ada tutor yang ditemukan</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Search, Filter, Star, ArrowLeft } from "lucide-vue-next";
import NavbarAdmin from "@/components/layout/navbar-admin.vue";
import { getTutors } from "@/services/adminService";
import { notify } from "@/utils/dialog";
import { avatarUrl } from "@/utils/format";
import { filterTutors } from "@/utils/tutorFilter";

const router = useRouter();

const searchName = ref("");
const searchSubject = ref("");
const loading = ref(true);
const allTutors = ref([]);

const subjects = computed(() =>
  [...new Set(allTutors.value.flatMap((tutor) => tutor.subjects))].sort()
);
const tutors = computed(() =>
  filterTutors(allTutors.value, { search: searchName.value, subject: searchSubject.value })
);

const viewTutorDetail = (id) => router.push(`/admin/kelola-tutor/${id}`);
const goToDashboard = () => router.push("/admin/dashboard");
const handleImageError = (event) => {
  event.target.onerror = null;
  event.target.src = avatarUrl(event.target.alt);
};

onMounted(async () => {
  try {
    allTutors.value = await getTutors();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.kelola-tutor-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2f7 0%, #f0f9fc 100%);
}

/* Back Button */
.btn-back {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: #41a6c2;
  border: 2px solid #41a6c2;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 2rem;
}

.btn-back:hover {
  background: #41a6c2;
  color: white;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #41a6c2;
  margin-bottom: 2rem;
  text-align: center;
}

/* Search Container */
.search-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  background: white;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.search-icon {
  color: #718096;
  margin-right: 0.75rem;
  flex-shrink: 0;
}

.search-input,
.search-select {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.95rem;
  color: #2d3748;
  background: transparent;
}

.search-select {
  cursor: pointer;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
  color: #718096;
}

.spinner {
  width: 48px;
  height: 48px;
  border: 4px solid #e2e8f0;
  border-top-color: #41a6c2;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Tutor Grid */
.tutor-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.tutor-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.tutor-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(65, 166, 194, 0.2);
}

.tutor-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.tutor-photo {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  background: linear-gradient(135deg, #41a6c2 0%, #5cb3cc 100%);
}

.tutor-info {
  flex: 1;
}

.tutor-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 0.25rem 0;
}

.tutor-subject {
  font-size: 0.9rem;
  color: #41a6c2;
  font-weight: 600;
  margin: 0 0 0.25rem 0;
}

.tutor-level {
  font-size: 0.85rem;
  color: #718096;
  margin: 0;
}

.tutor-stats {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #718096;
  font-size: 0.85rem;
}

.stat-item svg {
  color: #41a6c2;
}

.tutor-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.rating-value {
  font-size: 1rem;
  font-weight: 700;
  color: #2d3748;
}

.rating-count {
  font-size: 0.85rem;
  color: #718096;
}

.tutor-description {
  font-size: 0.9rem;
  color: #4a5568;
  line-height: 1.5;
  margin: 0;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 0;
  color: #a0aec0;
  font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 768px) {
  .page-title {
    font-size: 1.5rem;
  }

  .search-container {
    grid-template-columns: 1fr;
  }

  .tutor-grid {
    grid-template-columns: 1fr;
  }
}
</style>
