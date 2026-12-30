<template>
  <main class="min-h-screen flex flex-col items-center justify-center px-6 text-center">
    <p class="text-6xl font-bold text-[#41a6c2]">404</p>
    <h1 class="mt-4 text-xl font-semibold text-gray-800">Halaman tidak ditemukan</h1>
    <p class="mt-2 text-sm text-gray-500">Alamatnya mungkin salah atau halamannya sudah dipindah.</p>
    <router-link
      :to="home"
      class="mt-6 px-5 py-2.5 rounded-lg bg-[#41a6c2] text-white text-sm font-medium hover:bg-[#2c7a90] transition-colors"
    >
      Kembali
    </router-link>
  </main>
</template>

<script setup>
import { getUser, homePathFor } from "@/services/session";

const user = getUser();
const home = user ? homePathFor(user) : "/";
</script>
