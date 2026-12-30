<template>
  <div class="min-h-screen flex flex-col bg-[#EEF2F7] dashboard-scope relative">
    
    <div class="relative z-50">
      <Navbar />
    </div>

    <div class="lz-main-wrapper flex flex-col flex-1">
      
      <main class="flex-1 py-8 px-6 md:px-12 max-w-[1040px] w-full mx-auto font-body">
        
        <header class="mb-10">
          <h1 class="text-3xl md:text-4xl font-black text-[#1a2332] tracking-tight font-heading mb-2">
            Riwayat Pembayaran
          </h1>
          <p class="text-sm md:text-base font-medium text-[#5a6370]">
            Daftar transaksi dan status pembayaranmu
          </p>
        </header>

        <div class="space-y-6">
          
          <div v-if="isLoading" class="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-black/5 shadow-sm">
            <div class="animate-spin rounded-full h-12 w-12 border-4 border-[#1a2332]/10 border-t-[#1D9E75]"></div>
            <p class="mt-5 text-xs font-bold text-[#5a6370] uppercase tracking-widest">Memuat riwayat...</p>
          </div>

          <div v-else-if="paymentHistory.length === 0" class="bg-white rounded-2xl border border-black/5 p-16 md:p-24 text-center flex flex-col items-center shadow-sm">
            <div class="w-20 h-20 bg-[#EEF2F7] rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-10 h-10 text-[#9ba3ab]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" stroke-width="1.5"/><line x1="1" y1="10" x2="23" y2="10" stroke-width="1.5"/></svg>
            </div>
            <h3 class="text-xl font-black text-[#1a2332] font-heading mb-2">
              Belum ada riwayat pembayaran
            </h3>
            <p class="text-sm md:text-base font-medium text-[#5a6370] mb-8">
              Anda belum melakukan pembelian paket belajar.
            </p>
            <button @click="router.push('/packages')" class="bg-[#0C447C] text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-[#042C53] transition-colors shadow-md shadow-[#0C447C]/20 uppercase tracking-wider">
              Lihat Paket Belajar
            </button>
          </div>

          <div v-else
               v-for="payment in paymentHistory" :key="payment.payment_id"
               class="hifi-card overflow-hidden">
               
            <div class="pay-card-header">
              <div>
                <div class="text-xl font-black text-[#1a2332] font-heading">{{ payment.package_name }}</div>
                <div class="text-sm font-medium text-[#5a6370] mt-1.5 flex items-center gap-2">
                  {{ formatDate(payment.date_created) }} 
                  <span class="text-black/20">•</span>
                  <span>ID Pembayaran: <span class="font-bold text-[#1a2332]">{{ payment.payment_id }}</span></span>
                </div>
              </div>
              <span class="badge-hifi" :class="statusOf(payment).badge">
                {{ statusOf(payment).text }}
              </span>
            </div>

            <div class="pay-card-body">
              
              <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-5">

                <div class="field-box">
                  <div class="field-label">Metode Bayar</div>
                  <div class="field-val flex justify-between items-center gap-2">
                    <span class="truncate">{{ payment.payment_method || "-" }}</span>
                  </div>
                </div>
                
              </div>

              <div class="pay-status-box" :class="statusOf(payment).box">
                <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div class="flex items-center gap-2 text-sm font-bold" :class="statusOf(payment).color">
                    <svg v-if="payment.payment_status === 'validated'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    <svg v-else-if="payment.payment_status !== 'rejected'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/><polyline points="12 6 12 12 16 14" stroke-width="2"/></svg>
                    <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" stroke-width="2" stroke-linecap="round"/><line x1="6" y1="6" x2="18" y2="18" stroke-width="2" stroke-linecap="round"/></svg>
                    Status: {{ statusOf(payment).text }}
                  </div>
                </div>
                
                <div class="mt-4 sm:mt-0 text-left sm:text-right">
                  <div class="text-xs font-bold uppercase tracking-wider text-[#5a6370] mb-1">Total Pembayaran</div>
                  <span class="text-2xl font-black font-heading" :class="statusOf(payment).color">
                    {{ formatPrice(payment.amount) }}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import Navbar from "@/components/layout/navbar.vue";
import { getPaymentHistory } from "@/services/paymentService";
import { notify } from "@/utils/dialog";
import { formatDate, formatRupiah as formatPrice } from "@/utils/format";

const router = useRouter();
const isLoading = ref(true);
const paymentHistory = ref([]);

const STATUS = {
  pending: {
    text: "Menunggu Pembayaran",
    badge: "badge-warning",
    box: "bg-[#FAEEDA]",
    color: "text-[#EF9F27]",
  },
  uploaded: {
    text: "Menunggu Verifikasi",
    badge: "badge-warning",
    box: "bg-[#FAEEDA]",
    color: "text-[#EF9F27]",
  },
  validated: {
    text: "Berhasil",
    badge: "badge-success",
    box: "bg-[#EAF3DE]",
    color: "text-[#3B6D11]",
  },
  rejected: {
    text: "Ditolak",
    badge: "badge-error",
    box: "bg-[#fee2e2]",
    color: "text-[#dc2626]",
  },
};
const statusOf = (payment) =>
  STATUS[payment.payment_status] || {
    text: payment.payment_status,
    badge: "bg-[#EEF2F7] text-[#5a6370]",
    box: "bg-[#EEF2F7]",
    color: "text-[#5a6370]",
  };

onMounted(async () => {
  try {
    paymentHistory.value = await getPaymentHistory();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
/* COMPONENT: PAYMENT CARD DETAILS */
.pay-card-header {
  padding: 24px 28px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pay-card-body {
  padding: 24px 28px;
}

/* COMPONENT: GRID BOXES */
.field-box {
  background: #F4F7FB;
  border-radius: 12px;
  padding: 16px;
}
.field-label {
  font-size: 12px;
  color: #9ba3ab;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  font-weight: 800;
}
.field-val {
  font-size: 16px;
  font-weight: 800;
  color: #1a2332;
}

/* COMPONENT: STATUS BOX */
.pay-status-box {
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
}
@media (min-width: 640px) {
  .pay-status-box {
    flex-direction: row;
    align-items: center;
  }
}

/* COMPONENT: BADGES */
.badge-hifi {
  font-size: 12px;
  font-weight: 800;
  padding: 6px 16px;
  border-radius: 24px;
  letter-spacing: 0.5px;
}
.badge-success { background: #EAF3DE; color: #3B6D11; }
.badge-warning { background: #FAEEDA; color: #EF9F27; }
.badge-error   { background: #fee2e2; color: #dc2626; }
</style>
