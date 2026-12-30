<template>
  <div
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    @click.self="$emit('close')"
  >
    <form
      class="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      :aria-label="TITLES[section]"
      @submit.prevent="save"
    >
      <div class="sticky top-0 z-10 bg-white border-b px-6 py-4 flex justify-between items-center">
        <h3 class="text-xl font-semibold text-gray-800">{{ TITLES[section] }}</h3>
        <button
          type="button"
          class="text-gray-400 hover:text-gray-600 text-2xl"
          aria-label="Tutup"
          @click="$emit('close')"
        >
          ×
        </button>
      </div>

      <div class="p-6">
        <PersonalFields v-if="section === 'personal'" :form="form" />
        <AddressFields v-else-if="section === 'address'" :form="form" />
        <BankFields v-else-if="section === 'bank'" :form="form" />
        <LessonFields v-else-if="section === 'lesson'" :lesson="form.lesson" />
        <div v-else class="space-y-6">
          <div>
            <label for="tutor-experience" class="lz-field-label">Pengalaman</label>
            <textarea
              id="tutor-experience"
              v-model.trim="form.experience"
              rows="3"
              required
              class="lz-field-input"
            ></textarea>
          </div>
          <div>
            <label for="tutor-organization" class="lz-field-label">Organisasi</label>
            <input
              id="tutor-organization"
              v-model.trim="form.organization"
              type="text"
              required
              class="lz-field-input"
            />
          </div>
        </div>
      </div>

      <div class="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t">
        <button
          type="button"
          class="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          @click="$emit('close')"
        >
          Batal
        </button>
        <button
          type="submit"
          :disabled="isSaving"
          class="px-4 py-2 bg-[#2ba9b2] text-white rounded-lg hover:bg-[#2ba9b2]/90 disabled:opacity-50"
        >
          {{ isSaving ? "Menyimpan..." : "Simpan" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import PersonalFields from "./PersonalFields.vue";
import AddressFields from "./AddressFields.vue";
import BankFields from "./BankFields.vue";
import LessonFields from "./LessonFields.vue";
import { updateExperience, updateLesson, updatePersonal } from "@/services/tutorAccountService";
import { notify } from "@/utils/dialog";
import { toTutorForm, validateLesson, validatePersonal } from "@/utils/tutorForm";

const TITLES = {
  personal: "Edit Data Pribadi",
  address: "Edit Alamat",
  bank: "Edit Data Bank",
  lesson: "Edit Profil Mengajar",
  experience: "Edit Pengalaman",
};

const props = defineProps({
  section: { type: String, required: true },
  profile: { type: Object, required: true },
});
const emit = defineEmits(["close", "saved"]);

const form = reactive(toTutorForm(props.profile));
const isSaving = ref(false);

/** @returns {Promise<string>} peringatan, kosong jika semuanya tersimpan */
async function saveSection() {
  if (props.section === "lesson") {
    await updateLesson(form.lesson);
  } else if (props.section === "experience") {
    await updateExperience({ experience: form.experience, organization: [form.organization] });
  } else if (!(await updatePersonal(form))) {
    return "Data lain tersimpan, tetapi alamat belum tersimpan di server.";
  }
  return "";
}

async function save() {
  const problem = {
    lesson: () => validateLesson(form.lesson),
    experience: () => "",
  }[props.section]?.() ?? validatePersonal(form);
  if (problem) {
    notify(problem, "warning");
    return;
  }
  isSaving.value = true;
  try {
    const warning = await saveSection();
    await notify(warning || "Perubahan berhasil disimpan!", warning ? "warning" : "success");
    emit("saved");
  } catch (error) {
    notify(error.message, "error");
  } finally {
    isSaving.value = false;
  }
}
</script>
