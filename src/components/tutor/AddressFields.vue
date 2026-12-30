<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div v-for="(level, index) in LEVELS" :key="level.key">
      <label :for="`tutor-${level.key}`" class="lz-field-label">{{ level.label }}</label>
      <select
        :id="`tutor-${level.key}`"
        v-model="selected[level.key]"
        class="lz-field-input"
        :disabled="loading[level.list] || !lists[level.list].length"
        @change="select(index)"
      >
        <option value="">
          {{ loading[level.list] ? "Memuat..." : form.address[level.key] || `Pilih ${level.label}` }}
        </option>
        <option v-for="item in lists[level.list]" :key="item.id" :value="item.id">
          {{ item.name }}
        </option>
      </select>
    </div>
    <p v-if="error" class="sm:col-span-2 text-sm text-red-600">{{ error }}</p>
    <div class="sm:col-span-2">
      <label for="tutor-street" class="lz-field-label">Alamat Lengkap</label>
      <textarea
        id="tutor-street"
        v-model.trim="form.address.street"
        rows="3"
        class="lz-field-input"
        placeholder="Nama jalan, nomor rumah, RT/RW"
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useWilayah } from "@/composables/useWilayah";

const props = defineProps({
  form: { type: Object, required: true },
});

const LEVELS = [
  { key: "province", label: "Provinsi", list: "provinces" },
  { key: "regency", label: "Kota / Kabupaten", list: "regencies" },
  { key: "district", label: "Kecamatan", list: "districts" },
  { key: "subdistrict", label: "Desa / Kelurahan", list: "villages" },
];

const { lists, loading, selected, error, select, init } = useWilayah((names) =>
  Object.assign(props.form.address, names)
);

onMounted(() => init({ ...props.form.address }));
</script>
