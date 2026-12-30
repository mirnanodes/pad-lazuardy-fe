<template>
  <div class="min-h-screen bg-gray-50 py-10">
    <!-- Header -->
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-primary">Pembayaran Paket Belajar</h1>
      <p class="text-gray-600 text-sm mt-2">
        Selesaikan pembayaranmu untuk mulai belajar bersama Lazuardy
      </p>
    </div>

    <!-- Konten utama -->
    <div
      class="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-8 space-y-10"
    >
      <!-- Paket -->
      <section v-if="selectedPaket">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">
          {{ selectedPaket.nama }}
        </h2>
        <div class="flex items-baseline gap-3 mb-2">
          <p v-if="selectedPaket.diskon" class="text-sm line-through text-gray-400">
            {{ formatPrice(selectedPaket.hargaAsli) }}
          </p>
          <p class="text-2xl font-bold text-primary">
            {{ formatPrice(selectedPaket.hargaDiskon) }}
          </p>
          <span
            v-if="selectedPaket.diskon"
            class="text-xs bg-pink-500 text-white px-2 py-1 rounded-full"
          >
            Diskon {{ selectedPaket.diskon }}%
          </span>
        </div>
        <p class="text-gray-600 text-sm mb-4">{{ selectedPaket.deskripsi }}</p>
        <ul class="text-gray-700 text-sm space-y-2 list-disc pl-5">
          <li v-for="(fitur, index) in selectedPaket.fitur" :key="index">
            {{ fitur }}
          </li>
        </ul>
      </section>

      <!-- Pilih Bank -->
      <section>
        <h2 class="text-lg font-semibold text-gray-800 mb-3">
          Pilih Bank untuk Pembayaran
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label
            v-for="bank in banks"
            :key="bank.name"
            class="flex items-center gap-3 border rounded-xl p-3 cursor-pointer hover:border-primary transition"
            :class="
              selectedBank === bank.name
                ? 'border-primary bg-primary/5'
                : 'border-gray-200'
            "
          >
            <input
              type="radio"
              name="bank"
              :value="bank.name"
              v-model="selectedBank"
              class="text-primary focus:ring-primary"
            />
            <img
              :src="bank.logo"
              alt="bank logo"
              class="w-10 h-10 object-contain"
            />
            <div>
              <p class="font-semibold text-gray-700">{{ bank.name }}</p>
              <p class="text-xs text-gray-500">{{ bank.account }}</p>
            </div>
          </label>
        </div>
      </section>

      <!-- Ringkasan -->
      <section v-if="selectedPaket">
        <h2 class="text-lg font-semibold text-gray-800 mb-3">
          Ringkasan Transaksi
        </h2>
        <div class="bg-gray-50 rounded-xl p-4 border text-sm text-gray-700">
          <div class="flex justify-between py-1">
            <span>Harga Paket</span>
            <span>{{ formatPrice(selectedPaket.hargaDiskon) }}</span>
          </div>
          <div
            class="flex justify-between py-1 font-semibold border-t mt-2 pt-2"
          >
            <span>Total Tagihan</span>
            <span class="text-primary">{{
              formatPrice(selectedPaket.hargaDiskon)
            }}</span>
          </div>
        </div>
      </section>

      <!-- Upload Bukti -->
      <section>
        <h2 class="text-lg font-semibold text-gray-800 mb-3">
          Unggah Bukti Transfer
        </h2>
        <div
          :class="[
            'border-2 border-dashed rounded-xl p-6 text-center transition cursor-pointer',
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-gray-300 hover:border-primary',
          ]"
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleFileDrop"
          @click="$refs.fileInput.click()"
        >
          <p class="text-gray-600 text-sm mb-3">
            {{
              isDragging
                ? "📁 Lepaskan file di sini"
                : "Drag & drop atau klik untuk upload bukti pembayaran"
            }}
          </p>
          <input
            type="file"
            @change="handleUpload"
            class="hidden"
            ref="fileInput"
            accept=".jpg,.jpeg,.png,.pdf"
          />
          <button
            @click.stop="$refs.fileInput.click()"
            class="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-lg text-sm"
          >
            Pilih File
          </button>
          <p v-if="fileName" class="text-sm text-gray-700 mt-3">
            <span class="font-medium">File:</span> {{ fileName }}
          </p>
        </div>
        <p class="text-xs text-gray-500 mt-2">
          Format diterima: JPG, PNG, atau PDF • Maksimal ukuran file 5 MB
        </p>
      </section>

      <!-- Tombol Kirim -->
      <div class="flex justify-center gap-4 pt-4">
        <button
          @click="handleBatal"
          :disabled="isSubmitting"
          class="border-2 border-primary text-primary hover:bg-primary/10 font-semibold py-3 px-8 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Batal
        </button>
        <button
          @click="handleSubmit"
          :disabled="isSubmitting || !selectedPaket || !selectedBank || !uploadedFile"
          class="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ isSubmitting ? "Mengirim..." : "Kirim Bukti Pembayaran" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import LogoBRI from "@/assets/Bank_BRI_2000.svg";
import LogoBNI from "@/assets/Bank_Negara_Indonesia_logo_(2004).svg";
import LogoMandiri from "@/assets/Bank_Mandiri_logo_2016.svg";
import { createOrder, getPackage, uploadPaymentProof } from "@/services/paymentService";
import { confirmAction, notify } from "@/utils/dialog";
import { validateProofFile } from "@/utils/file";
import { formatRupiah as formatPrice } from "@/utils/format";

const route = useRoute();
const router = useRouter();

const selectedPaket = ref(null);
const selectedBank = ref("");
const fileName = ref("");
const uploadedFile = ref(null);
const isSubmitting = ref(false);
const isDragging = ref(false);

// Disimpan supaya kirim ulang bukti tidak membuat order kedua
let paymentId = null;

const banks = [
  {
    name: "Bank BRI",
    code: "bri",
    account: "9876543210 - a.n Bimbel Lazuardy",
    logo: LogoBRI,
  },
  {
    name: "Bank BNI",
    code: "bni",
    account: "1239876540 - a.n Bimbel Lazuardy",
    logo: LogoBNI,
  },
  {
    name: "Bank Mandiri",
    code: "mandiri",
    account: "4321567890 - a.n Bimbel Lazuardy",
    logo: LogoMandiri,
  },
];

const pickFile = (file) => {
  if (!file) return;
  const problem = validateProofFile(file);
  if (problem) {
    notify(problem, "warning");
    return;
  }
  uploadedFile.value = file;
  fileName.value = file.name;
};

const handleUpload = (event) => pickFile(event.target.files[0]);
const handleFileDrop = (event) => {
  isDragging.value = false;
  pickFile(event.dataTransfer.files[0]);
};

const handleSubmit = async () => {
  isSubmitting.value = true;
  try {
    paymentId ??= await createOrder({
      packageId: selectedPaket.value.id,
      amount: selectedPaket.value.hargaDiskon,
      paymentMethod: banks.find((bank) => bank.name === selectedBank.value).code,
    });
    await uploadPaymentProof(paymentId, uploadedFile.value);
    router.push("/payment/success");
  } catch (error) {
    notify(
      paymentId
        ? `Pesanan sudah dibuat, tetapi bukti pembayaran gagal dikirim. ${error.message}`
        : error.message,
      "error"
    );
  } finally {
    isSubmitting.value = false;
  }
};

const handleBatal = async () => {
  if (await confirmAction("Data yang sudah diisi akan hilang.", "Batalkan pembayaran?")) {
    router.push("/packages");
  }
};

onMounted(async () => {
  try {
    selectedPaket.value = await getPackage(route.query.id);
  } catch {
    await notify("Paket tidak ditemukan. Silakan pilih paket lagi.", "warning");
    router.replace("/packages");
  }
});
</script>

<style scoped>
.text-primary {
  color: #2ba9b2;
}
.bg-primary {
  background-color: #2ba9b2;
}
.bg-primary-dark {
  background-color: #228c92;
}
</style>
