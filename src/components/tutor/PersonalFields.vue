<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div>
      <label for="tutor-name" class="lz-field-label">Nama Lengkap</label>
      <input id="tutor-name" v-model.trim="form.name" type="text" class="lz-field-input" />
    </div>
    <div>
      <label for="tutor-gender" class="lz-field-label">Jenis Kelamin</label>
      <select id="tutor-gender" v-model="form.gender" class="lz-field-input">
        <option value="" disabled>Pilih jenis kelamin</option>
        <option value="male">Laki-laki</option>
        <option value="female">Perempuan</option>
      </select>
    </div>
    <div>
      <label for="tutor-birth" class="lz-field-label">Tanggal Lahir</label>
      <input id="tutor-birth" v-model="form.dateOfBirth" type="date" class="lz-field-input" />
    </div>
    <div>
      <label for="tutor-phone" class="lz-field-label">No. Telepon</label>
      <input
        id="tutor-phone"
        v-model.trim="form.phone"
        type="tel"
        class="lz-field-input"
        placeholder="08xxxxxxxxxx"
      />
    </div>
    <div>
      <label for="tutor-religion" class="lz-field-label">Agama</label>
      <select id="tutor-religion" v-model="form.religion" class="lz-field-input">
        <option value="" disabled>Pilih agama</option>
        <option v-for="religion in RELIGIONS" :key="religion" :value="religion">
          {{ capitalize(religion) }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { capitalize } from "@/utils/format";
import { RELIGIONS } from "@/utils/tutorForm";

defineProps({
  form: { type: Object, required: true },
});
</script>
