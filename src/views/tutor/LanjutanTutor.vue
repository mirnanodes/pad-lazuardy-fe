<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- White Card Container -->
      <div class="bg-white rounded-lg shadow-md p-8">
        <h1 class="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Data Lanjutan
        </h1>

        <!-- Detail Sekolah Card -->
        <div class="border border-gray-200 rounded-lg p-6 mb-6">
          <h2 class="text-lg font-medium text-gray-900 mb-4">Data Tutor</h2>
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <!-- Pengalaman -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Pengalaman</label
              >
              <input
                type="text"
                v-model="form.pengalaman"
                required
                class="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
              />
            </div>

            <!-- Organisasi -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Organisasi</label
              >
              <input
                type="text"
                v-model="form.organisasi"
                required
                class="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
              />
            </div>

            <!-- Bank -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Nama Bank <span class="text-red-500">*</span></label
              >
              <input
                type="text"
                v-model="form.bank"
                placeholder="Contoh: BCA, Mandiri, BNI"
                class="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
              />
            </div>

            <!-- Nomor Rekening -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Nomor Rekening <span class="text-red-500">*</span></label
              >
              <input
                type="text"
                v-model="form.rekening"
                placeholder="Masukkan nomor rekening"
                class="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-teal-500 sm:text-sm"
              />
            </div>

            <!-- Dokumen -->
            <div v-for="(label, type) in documentLabels" :key="type">
              <label class="block text-sm font-medium text-gray-700 mb-1" :for="type"
                >Link {{ label }}</label
              >
              <input
                :id="type"
                type="url"
                v-model.trim="form.documents[type]"
                placeholder="https://drive.google.com/..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-teal-500"
              />
            </div>
            <p class="text-xs text-gray-500">
              Dokumen opsional. Pastikan link bisa dibuka oleh admin.
            </p>

            <!-- Submit Button -->
            <div class="flex justify-end mt-6">
              <button
                type="submit"
                :disabled="submitting"
                class="bg-[#41a6c2] hover:bg-teal-600 text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-60"
              >
                {{ submitting ? "Menyimpan..." : "Selanjutnya" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useRegisterTutorStore } from "@/stores/registerStore";
import { registerTutor } from "@/services/registerService";
import { notify } from "@/utils/dialog";

const router = useRouter();
const register = useRegisterTutorStore();
const submitting = ref(false);

const form = reactive({
  pengalaman: "",
  organisasi: "",
  bank: "",
  rekening: "",
  documents: { cv: "", ktp: "", ijazah: "" },
});

const documentLabels = { cv: "CV", ktp: "KTP", ijazah: "Ijazah" };

onMounted(() => {
  if (!register.form.password) router.replace("/tutor/register");
});

async function handleSubmit() {
  submitting.value = true;
  try {
    const { applicationSaved } = await registerTutor(register.form, form);
    register.reset();
    await notify(
      applicationSaved
        ? "Registrasi berhasil! Menunggu verifikasi admin."
        : "Akun berhasil dibuat, tetapi pengalaman dan dokumen belum tersimpan. Lengkapi lagi di halaman profil.",
      applicationSaved ? "success" : "warning"
    );
    router.replace("/tutor/home-pending");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    submitting.value = false;
  }
}
</script>
