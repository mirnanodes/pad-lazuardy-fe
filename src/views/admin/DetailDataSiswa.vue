<template>
  <div class="min-h-screen bg-gradient-to-br from-[#e3f2f7] to-[#f0f9fc]">
    <NavbarAdmin />

    <main class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        @click="goBack"
        class="flex items-center gap-2 text-gray-600 hover:text-[#41a6c2] mb-6 transition"
      >
        <ArrowLeft class="w-5 h-5" />
        <span>Kembali ke Dashboard</span>
      </button>

      <h2 class="text-3xl font-bold text-[#41a6c2] mb-8 text-center">Verifikasi Pembayaran</h2>

      <div v-if="!payment" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#41a6c2] border-t-transparent"
        ></div>
        <p class="mt-4 text-gray-600">Memuat data...</p>
      </div>

      <template v-else>
        <DetailSection title="Pembayaran" :fields="paymentFields">
          <div class="border-t mt-6 pt-4">
            <p class="text-sm text-gray-500 mb-2">Bukti Pembayaran</p>
            <a
              v-if="payment.proofUrl"
              :href="payment.proofUrl"
              target="_blank"
              rel="noopener"
              class="text-[#41a6c2] hover:underline text-sm"
            >
              <img
                v-if="/\.(jpe?g|png|gif|webp)$/i.test(payment.proofUrl)"
                :src="payment.proofUrl"
                alt="Bukti pembayaran"
                class="max-w-full h-auto rounded-lg border mb-2"
              />
              Buka bukti pembayaran
            </a>
            <p v-else class="text-sm text-gray-500">Belum ada bukti pembayaran</p>
          </div>
          <div class="flex justify-center gap-3 mt-6">
            <button
              :disabled="isSaving"
              class="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition disabled:opacity-50"
              @click="handleReject"
            >
              Tolak
            </button>
            <button
              :disabled="isSaving"
              class="px-8 py-3 bg-[#41a6c2] hover:bg-[#358a9f] text-white rounded-lg font-semibold transition disabled:opacity-50"
              @click="handleApprove"
            >
              Verifikasi
            </button>
          </div>
        </DetailSection>

        <DetailSection
          v-for="section in studentSections"
          :key="section.title"
          :title="section.title"
          :fields="section.fields"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ArrowLeft } from "lucide-vue-next";
import NavbarAdmin from "@/components/layout/navbar-admin.vue";
import DetailSection from "@/components/admin/DetailSection.vue";
import { acceptPayment, getPaymentDetail, rejectPayment } from "@/services/adminService";
import { confirmAction, notify } from "@/utils/dialog";
import { formatRupiah } from "@/utils/format";

const route = useRoute();
const router = useRouter();

const payment = ref(null);
const student = ref({});
const isSaving = ref(false);

const paymentFields = computed(() => [
  { label: "Nama Paket", value: payment.value.packageName },
  { label: "Status", value: payment.value.status },
  { label: "Total Pembayaran", value: formatRupiah(payment.value.amount) },
]);

const studentSections = computed(() => {
  const s = student.value;
  return [
    {
      title: "Detail Pribadi",
      fields: [
        { label: "Nama Lengkap", value: s.namaLengkap },
        { label: "Email", value: s.email },
        { label: "Jenis Kelamin", value: s.jenisKelamin },
        { label: "Tanggal Lahir", value: s.tanggalLahir },
        { label: "No. Telepon", value: s.noTelepon },
        { label: "Agama", value: s.agama },
      ],
    },
    {
      title: "Detail Alamat",
      fields: [
        { label: "Provinsi", value: s.provinsi },
        { label: "Kota/Kabupaten", value: s.kota },
        { label: "Kecamatan", value: s.kecamatan },
        { label: "Desa/Kelurahan", value: s.desa },
        { label: "Alamat Lengkap", value: s.alamatLengkap, wide: true },
      ],
    },
    {
      title: "Sekolah dan Orang Tua/Wali",
      fields: [
        { label: "Kelas", value: s.kelas, wide: true },
        { label: "Nama Orang Tua/Wali", value: s.namaOrangTua },
        { label: "No. Telepon Orang Tua/Wali", value: s.nomorOrangTua },
      ],
    },
  ];
});

const goBack = () => router.push("/admin/dashboard");

async function review(action, question, successMessage) {
  if (!(await confirmAction(question, "Konfirmasi"))) return;
  isSaving.value = true;
  try {
    await action(payment.value.id);
    await notify(successMessage, "success");
    goBack();
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSaving.value = false;
  }
}
const handleApprove = () =>
  review(
    acceptPayment,
    `Verifikasi pembayaran untuk ${payment.value.packageName}?`,
    "Pembayaran berhasil diverifikasi!"
  );
const handleReject = () =>
  review(
    rejectPayment,
    `Tolak pembayaran untuk ${payment.value.packageName}?`,
    "Pembayaran berhasil ditolak."
  );

onMounted(async () => {
  try {
    ({ payment: payment.value, student: student.value } = await getPaymentDetail(route.query.id));
  } catch (error) {
    await notify(error.message, "error");
    goBack();
  }
});
</script>
