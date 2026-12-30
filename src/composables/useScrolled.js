import { onBeforeUnmount, onMounted, ref } from "vue";

/** true setelah halaman digulir melewati `offset` piksel. */
export function useScrolled(offset = 20) {
  const isScrolled = ref(false);
  const update = () => {
    isScrolled.value = window.scrollY > offset;
  };
  onMounted(() => window.addEventListener("scroll", update, { passive: true }));
  onBeforeUnmount(() => window.removeEventListener("scroll", update));
  return isScrolled;
}
