<template>
  <div>
    <select
      v-model="selected.province"
      @change="select(0)"
      class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
    >
      <option value="">Pilih Provinsi</option>
      <option v-for="p in lists.provinces" :key="p.id" :value="p.id">
        {{ p.name }}
      </option>
    </select>
  </div>

  <div>
    <select
      v-model="selected.regency"
      @change="select(1)"
      :disabled="!selected.province || loading.regencies"
      class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
    >
      <option value="">Pilih Kota/Kabupaten</option>
      <option v-for="r in lists.regencies" :key="r.id" :value="r.id">
        {{ r.name }}
      </option>
    </select>
  </div>

  <div>
    <select
      v-model="selected.district"
      @change="select(2)"
      :disabled="!selected.regency || loading.districts"
      class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
    >
      <option value="">Pilih Kecamatan</option>
      <option v-for="d in lists.districts" :key="d.id" :value="d.id">
        {{ d.name }}
      </option>
    </select>
  </div>

  <div>
    <select
      v-model="selected.subdistrict"
      @change="select(3)"
      :disabled="!selected.district || loading.villages"
      class="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
    >
      <option value="">Pilih Desa/Kelurahan</option>
      <option v-for="v in lists.villages" :key="v.id" :value="v.id">
        {{ v.name }}
      </option>
    </select>
  </div>

  <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
</template>

<script setup>
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useWilayah } from "@/composables/useWilayah";
import { useRegisterStore, useRegisterTutorStore } from "@/stores/registerStore";

const props = defineProps({
  storeType: { type: String, default: "student" }, // "student" atau "tutor"
});

const store = props.storeType === "tutor" ? useRegisterTutorStore() : useRegisterStore();
const { form } = storeToRefs(store);

const { lists, loading, selected, error, select, init } = useWilayah((names) => {
  form.value.provinsi = names.province;
  form.value.kabupaten = names.regency;
  form.value.kecamatan = names.district;
  form.value.kelurahan = names.subdistrict;
});

onMounted(() =>
  init({
    province: form.value.provinsi,
    regency: form.value.kabupaten,
    district: form.value.kecamatan,
    subdistrict: form.value.kelurahan,
  })
);
</script>
