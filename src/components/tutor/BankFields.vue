<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
    <div>
      <label for="tutor-bank" class="lz-field-label">Nama Bank</label>
      <input
        id="tutor-bank"
        v-model.trim="form.bank"
        type="text"
        class="lz-field-input"
        placeholder="Contoh: BRI"
      />
    </div>
    <div>
      <label for="tutor-rekening" class="lz-field-label">Nomor Rekening</label>
      <input
        id="tutor-rekening"
        v-model.trim="form.rekening"
        type="text"
        inputmode="numeric"
        class="lz-field-input"
      />
    </div>
    <p class="sm:col-span-2 text-xs text-gray-500">
      Kosongkan jika tidak ingin mengubah rekening yang sudah tersimpan.
    </p>
  </div>
</template>

<script setup>
defineProps({
  form: { type: Object, required: true },
});
</script>
