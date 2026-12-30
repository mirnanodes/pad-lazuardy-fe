import { computed, nextTick, onMounted, onUnmounted, ref } from "vue";
import { resendRegisterOtp, verifyRegisterOtp } from "@/services/registerService";

export const OTP_LENGTH = 4;
const emptyDigits = () => Array.from({ length: OTP_LENGTH }, () => "");

/** Logika kotak OTP pendaftaran: isi, tempel, verifikasi, dan kirim ulang. */
export function useRegisterOtp(getEmail, onVerified = () => {}) {
  const boxes = ref([]);
  const digits = ref(emptyDigits());
  const busy = ref(false);
  const msg = ref("");
  const err = ref("");
  const verified = ref(false);
  const cooldown = ref(0);
  let timer = null;

  const code = computed(() => digits.value.join("").replace(/\D/g, ""));
  const canVerify = computed(() => code.value.length === OTP_LENGTH);

  const focusBox = (index) => nextTick(() => boxes.value[index]?.focus());

  function onInput(index) {
    err.value = "";
    msg.value = "";
    verified.value = false;
    digits.value[index] = (digits.value[index] || "").replace(/\D/g, "").slice(0, 1);
    if (digits.value[index] && index < OTP_LENGTH - 1) focusBox(index + 1);
  }

  function onBackspace(index) {
    if (digits.value[index]) {
      digits.value[index] = "";
    } else if (index > 0) {
      digits.value[index - 1] = "";
      focusBox(index - 1);
    }
  }

  function onPaste(event) {
    const text = (event.clipboardData?.getData("text") ?? "").replace(/\D/g, "");
    if (!text) return;
    digits.value = emptyDigits().map((_, i) => text[i] ?? "");
    focusBox(Math.min(text.length, OTP_LENGTH) - 1);
  }

  function startCooldown(seconds) {
    clearInterval(timer);
    cooldown.value = seconds;
    timer = setInterval(() => {
      cooldown.value--;
      if (cooldown.value <= 0) clearInterval(timer);
    }, 1000);
  }

  async function run(action) {
    if (busy.value) return;
    busy.value = true;
    err.value = "";
    msg.value = "";
    try {
      await action();
    } catch (error) {
      err.value = error.message;
    } finally {
      busy.value = false;
    }
  }

  const sendOtp = () =>
    run(async () => {
      await resendRegisterOtp(getEmail());
      msg.value = "Kode OTP terkirim";
      startCooldown(30);
    });

  const verifyOtp = () =>
    run(async () => {
      if (!canVerify.value) throw new Error(`Masukkan ${OTP_LENGTH} digit OTP`);
      try {
        await verifyRegisterOtp({ email: getEmail(), otp: code.value });
      } catch (error) {
        digits.value = emptyDigits();
        focusBox(0);
        throw error.status === 400 ? new Error("Kode OTP salah atau kedaluwarsa.") : error;
      }
      msg.value = "Kode OTP benar";
      verified.value = true;
      onVerified();
    });

  onMounted(() => {
    focusBox(0);
    startCooldown(60);
  });
  onUnmounted(() => clearInterval(timer));

  return {
    boxes, digits, busy, msg, err, verified, cooldown, code, canVerify,
    onInput, onBackspace, onPaste, sendOtp, verifyOtp,
  };
}
