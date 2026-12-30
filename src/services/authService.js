import { api } from "./http";
import { clearSession, getToken, setToken, setUser } from "./session";

// /me tidak menyertakan status verifikasi tutor, jadi diambil dari profil publiknya.
async function fetchTutorStatus(userId) {
  const { data } = await api(`/tutor-profile/${userId}`);
  return data?.tutor_info?.status || "verify";
}

/** Ambil user terbaru dari server lalu simpan ke sesi. */
export async function refreshUser() {
  const { user } = await api("/me");
  if (user.role === "tutor") {
    user.tutor_status = await fetchTutorStatus(user.id);
  }
  setUser(user);
  return user;
}

export async function startSession(token) {
  setToken(token);
  try {
    return await refreshUser();
  } catch (error) {
    clearSession();
    throw error;
  }
}

export async function login({ email, password }) {
  const { token } = await api("/login", {
    method: "POST",
    body: { email, password },
    token: null,
  });
  return startSession(token);
}

/** Sesi lokal selalu dihapus, walau server tidak bisa dihubungi. */
export async function logout() {
  const token = getToken();
  clearSession();
  if (!token) return;
  await api("/logout", { method: "POST", token }).catch(() => {});
}

export const requestPasswordReset = (email) =>
  api("/forgot-password", { method: "POST", body: { email } });

export const verifyPasswordReset = ({ otp, tempToken }) =>
  api("/forgot-password/verify", {
    method: "PATCH",
    body: { otp_code: otp, temp_token: tempToken },
  });

export const resetPassword = ({ token, password, passwordConfirmation }) =>
  api("/reset-password", {
    method: "PATCH",
    body: { token, password, password_confirmation: passwordConfirmation },
  });
