<template>
  <div class="dashboard-admin">
    <!-- Header -->
    <NavbarAdmin />
    <div class="max-w-6xl mx-auto">
      <div class="header">
        <h1 class="title">Dashboard Admin</h1>
      </div>

      <!-- Statistics Cards -->
      <div class="stats-grid">
        <div class="stat-card" v-if="loadingStats">
          <div class="stat-content">
            <p class="stat-label">Memuat data...</p>
          </div>
        </div>
        <template v-else>
          <div class="stat-card">
            <div class="stat-icon students">
              <Users />
            </div>
            <div class="stat-content">
              <p class="stat-label">Total Siswa</p>
              <p class="stat-value">{{ stats.totalStudents }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon tutors">
              <Users />
            </div>
            <div class="stat-content">
              <p class="stat-label">Total Tutor</p>
              <p class="stat-value">{{ stats.totalTutors }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon transactions">
              <DollarSign />
            </div>
            <div class="stat-content">
              <p class="stat-label">Transaksi Bulan Ini</p>
              <p class="stat-value">{{ stats.monthlyTransactions }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon rating">
              <Star />
            </div>
            <div class="stat-content">
              <p class="stat-label">Rating Rata-rata</p>
              <p class="stat-value">
                {{ stats.averageRating }}
                <Star
                  :size="28"
                  fill="#FFD700"
                  color="#FFD700"
                  class="star-icon"
                />
              </p>
            </div>
          </div>
        </template>
      </div>

      <!-- Kelola Tutor Card -->
      <div class="table-section">
        <div class="section-header">
          <h2 class="section-title">Kelola Tutor</h2>
          <router-link to="/admin/kelola-tutor" class="link-selengkapnya">
            Lihat Selengkapnya →
          </router-link>
        </div>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nama Tutor</th>
                <th>Email</th>
                <th>Gaji Belum Dibayar</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loadingTutorManagement">
                <td colspan="3" class="empty-state">Memuat data...</td>
              </tr>
              <tr v-else-if="tutorManagementList.length === 0">
                <td colspan="3" class="empty-state">Tidak ada data tutor</td>
              </tr>
              <tr v-else v-for="tutor in tutorManagementList" :key="tutor.id">
                <td>{{ tutor.name }}</td>
                <td>{{ tutor.email }}</td>
                <td>{{ formatCurrency(tutor.salary) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Verifikasi Tutor -->
      <div class="table-section">
        <div class="section-header">
          <h2 class="section-title">Verifikasi Tutor</h2>
        </div>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nama Tutor</th>
                <th>Mata Pelajaran</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loadingTutors">
                <td colspan="4" class="empty-state">Memuat data...</td>
              </tr>
              <tr v-else-if="tutorVerifications.length === 0">
                <td colspan="4" class="empty-state">
                  Tidak ada data verifikasi tutor
                </td>
              </tr>
              <tr v-else v-for="tutor in tutorVerifications" :key="tutor.id">
                <td>{{ tutor.name }}</td>
                <td>{{ tutor.subject }}</td>
                <td>
                  <span :class="['status-badge', tutor.status.toLowerCase()]">
                    {{ tutor.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button
                      @click="viewTutorDetail(tutor.id)"
                      class="btn-action btn-detail"
                    >
                      Cek Data
                    </button>
                    <button
                      @click="approveTutor(tutor.id)"
                      class="btn-action btn-approve"
                    >
                      Setujui
                    </button>
                    <button
                      @click="rejectTutor(tutor.id)"
                      class="btn-action btn-reject"
                    >
                      Tolak
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Verifikasi Pembayaran -->
      <div class="table-section">
        <div class="section-header">
          <h2 class="section-title">Verifikasi Pembayaran</h2>
        </div>
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nama Siswa</th>
                <th>Paket</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="loadingPayments">
                <td colspan="4" class="empty-state">Memuat data...</td>
              </tr>
              <tr v-else-if="paymentVerifications.length === 0">
                <td colspan="4" class="empty-state">
                  Tidak ada data verifikasi pembayaran
                </td>
              </tr>
              <tr
                v-else
                v-for="payment in paymentVerifications"
                :key="payment.id"
              >
                <td>{{ payment.studentName }}</td>
                <td>{{ payment.package }}</td>
                <td>
                  <span :class="['status-badge', payment.status.toLowerCase()]">
                    {{ payment.status }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button
                      @click="viewPaymentDetail(payment.id)"
                      class="btn-action btn-detail"
                    >
                      Cek Data
                    </button>
                    <button
                      @click="verifyPayment(payment.id)"
                      class="btn-action btn-approve"
                    >
                      Verifikasi
                    </button>
                    <button
                      @click="rejectPayment(payment.id)"
                      class="btn-action btn-reject"
                    >
                      Tolak
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { DollarSign, Star, Users } from "lucide-vue-next";
import NavbarAdmin from "@/components/layout/navbar-admin.vue";
import * as admin from "@/services/adminService";
import { confirmAction, notify } from "@/utils/dialog";
import { formatRupiah as formatCurrency } from "@/utils/format";

const router = useRouter();

/** Data satu tabel beserta status memuatnya, supaya satu bagian gagal tidak menjatuhkan yang lain. */
function useSection(fetchData, initial = []) {
  const data = ref(initial);
  const loading = ref(true);
  const load = async () => {
    loading.value = true;
    try {
      data.value = await fetchData();
    } catch (error) {
      notify(error.message, "error");
    } finally {
      loading.value = false;
    }
  };
  return { data, loading, load };
}

const {
  data: stats,
  loading: loadingStats,
  load: loadStatistics,
} = useSection(admin.getStatistics, {
  totalStudents: 0,
  totalTutors: 0,
  monthlyTransactions: 0,
  averageRating: 0,
});
const {
  data: tutorVerifications,
  loading: loadingTutors,
  load: loadPendingTutors,
} = useSection(admin.getPendingTutors);
const {
  data: paymentVerifications,
  loading: loadingPayments,
  load: loadPendingPayments,
} = useSection(admin.getPendingPayments);
const {
  data: tutorManagementList,
  loading: loadingTutorManagement,
  load: loadTutorManagement,
} = useSection(admin.getTutorSalaries);

const viewTutorDetail = (id) => router.push({ path: "/admin/data-tutor", query: { id } });
const viewPaymentDetail = (id) => router.push({ path: "/admin/data-siswa", query: { id } });

async function review(action, id, { question, success, reload }) {
  if (!(await confirmAction(question, "Konfirmasi"))) return;
  try {
    await action(id);
    notify(success, "success");
  } catch (error) {
    notify(error.message, "error");
  }
  reload();
}

const approveTutor = (id) =>
  review(admin.approveTutor, id, {
    question: "Apakah Anda yakin ingin menyetujui tutor ini?",
    success: "Tutor berhasil disetujui!",
    reload: loadPendingTutors,
  });
const rejectTutor = (id) =>
  review(admin.rejectTutor, id, {
    question: "Apakah Anda yakin ingin menolak tutor ini?",
    success: "Tutor berhasil ditolak.",
    reload: loadPendingTutors,
  });
const verifyPayment = (id) =>
  review(admin.acceptPayment, id, {
    question: "Apakah Anda yakin ingin memverifikasi pembayaran ini?",
    success: "Pembayaran berhasil diverifikasi!",
    reload: loadPendingPayments,
  });
const rejectPayment = (id) =>
  review(admin.rejectPayment, id, {
    question: "Apakah Anda yakin ingin menolak pembayaran ini?",
    success: "Pembayaran berhasil ditolak.",
    reload: loadPendingPayments,
  });

onMounted(() => {
  loadStatistics();
  loadPendingTutors();
  loadPendingPayments();
  loadTutorManagement();
});
</script>

<style scoped>
.dashboard-admin {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f2f7 0%, #f0f9fc 100%);
  padding: 2rem;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #2c3e50;
}

.btn-logout {
  background: #41a6c2;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-logout:hover {
  background: #358a9f;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(65, 166, 194, 0.3);
}

/* Statistics Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(65, 166, 194, 0.2);
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.stat-icon.students {
  background: linear-gradient(135deg, #41a6c2 0%, #5cb3cc 100%);
}

.stat-icon.tutors {
  background: linear-gradient(135deg, #41a6c2 0%, #5cb3cc 100%);
}

.stat-icon.transactions {
  background: linear-gradient(135deg, #41a6c2 0%, #5cb3cc 100%);
}

.stat-icon.rating {
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: #718096;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.875rem;
  font-weight: 700;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.star-icon {
  flex-shrink: 0;
}

/* Table Section */
.table-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid #e2e8f0;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #41a6c2;
  margin: 0;
}

.link-selengkapnya {
  color: #41a6c2;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.2s ease;
}

.link-selengkapnya:hover {
  color: #358a9f;
}

.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead {
  background: #41a6c2;
  color: white;
}

.data-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.data-table tbody tr {
  transition: background-color 0.2s ease;
}

.data-table tbody tr:hover {
  background-color: #f7fafc;
}

.empty-state {
  text-align: center;
  color: #a0aec0;
  padding: 2rem !important;
  font-style: italic;
}

/* Status Badge */
.status-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
}

.status-badge.menunggu {
  background: #fef3c7;
  color: #92400e;
}

.status-badge.disetujui,
.status-badge.terverifikasi {
  background: #d1fae5;
  color: #065f46;
}

.status-badge.ditolak {
  background: #fee2e2;
  color: #991b1b;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.btn-action {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-detail {
  background: #41a6c2;
  color: white;
}

.btn-detail:hover {
  background: #358a9f;
}

.btn-approve {
  background: #10b981;
  color: white;
}

.btn-approve:hover {
  background: #059669;
}

.btn-reject {
  background: #ef4444;
  color: white;
}

.btn-reject:hover {
  background: #dc2626;
}

/* Responsive */
@media (max-width: 768px) {
  .dashboard-admin {
    padding: 1rem;
  }

  .title {
    font-size: 1.5rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 1rem;
  }

  .stat-icon {
    width: 48px;
    height: 48px;
  }

  .stat-icon svg {
    width: 24px;
    height: 24px;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .table-section {
    padding: 1rem;
  }

  .section-title {
    font-size: 1.25rem;
  }

  .data-table th,
  .data-table td {
    padding: 0.75rem 0.5rem;
    font-size: 0.875rem;
  }

  .action-buttons {
    flex-direction: column;
  }

  .btn-action {
    width: 100%;
  }
}
</style>
