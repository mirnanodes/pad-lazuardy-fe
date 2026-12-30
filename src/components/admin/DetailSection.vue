<template>
  <section class="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6">
    <h3 class="text-xl font-bold text-[#41a6c2] mb-6">{{ title }}</h3>
    <dl v-if="fields.length" class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div v-for="field in fields" :key="field.label" :class="field.wide && 'sm:col-span-2'">
        <dt class="text-sm text-gray-500 mb-1">{{ field.label }}</dt>
        <dd class="text-base font-medium text-gray-800">{{ field.value || "-" }}</dd>
      </div>
    </dl>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  // [{ label, value, wide? }]
  fields: { type: Array, default: () => [] },
});
</script>
