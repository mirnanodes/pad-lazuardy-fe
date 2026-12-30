<template>
  <div class="space-y-6">
    <div>
      <label for="tutor-mode" class="lz-field-label">Metode Pembelajaran</label>
      <select id="tutor-mode" v-model="lesson.courseMode" class="lz-field-input">
        <option value="" disabled>Pilih metode</option>
        <option value="online">Online</option>
        <option value="offline">Offline</option>
      </select>
    </div>
    <div>
      <label for="tutor-about" class="lz-field-label">Tentang Saya</label>
      <textarea
        id="tutor-about"
        v-model="lesson.description"
        rows="4"
        maxlength="1000"
        class="lz-field-input"
        placeholder="Ceritakan pengalaman dan gaya mengajarmu"
      ></textarea>
    </div>
    <div>
      <label for="tutor-method" class="lz-field-label">Cara Mengajar</label>
      <input
        id="tutor-method"
        v-model="lesson.learningMethod"
        type="text"
        maxlength="50"
        class="lz-field-input"
        placeholder="Contoh: Diskusi dan latihan soal"
      />
    </div>
    <div>
      <label for="tutor-skills" class="lz-field-label">Keahlian</label>
      <input
        id="tutor-skills"
        v-model="skills"
        type="text"
        class="lz-field-input"
        placeholder="Pisahkan dengan koma, contoh: Aljabar, Kalkulus"
      />
    </div>
    <fieldset>
      <legend class="lz-field-label">Jadwal Mengajar</legend>
      <div
        v-for="(schedule, index) in lesson.schedules"
        :key="index"
        class="flex items-center gap-3 mb-3"
      >
        <select v-model="schedule.day" class="lz-field-input" :aria-label="`Hari ${index + 1}`">
          <option value="" disabled>Pilih hari</option>
          <option v-for="day in DAYS" :key="day" :value="day">{{ capitalize(day) }}</option>
        </select>
        <input
          v-model="schedule.time"
          type="time"
          class="lz-field-input"
          :aria-label="`Jam ${index + 1}`"
        />
        <button
          type="button"
          class="text-sm text-red-600 hover:underline shrink-0"
          @click="lesson.schedules.splice(index, 1)"
        >
          Hapus
        </button>
      </div>
      <button
        type="button"
        class="text-sm text-[#1D9E75] font-medium hover:underline"
        @click="lesson.schedules.push({ day: '', time: '' })"
      >
        + Tambah Jadwal
      </button>
    </fieldset>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { capitalize } from "@/utils/format";
import { DAYS } from "@/utils/tutorForm";

const props = defineProps({
  lesson: { type: Object, required: true },
});

const skills = ref(props.lesson.qualification.join(", "));
watch(skills, (text) => {
  props.lesson.qualification = text
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
});
</script>
