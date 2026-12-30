// Satu-satunya tempat yang membaca dan menulis sesi login di localStorage.
const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);

export const setUser = (user) =>
  localStorage.setItem(USER_KEY, JSON.stringify(user));

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export const isTutorActive = (user) => user?.tutor_status === "active";

/** Halaman pertama yang dibuka setelah login, sesuai role dan status tutor. */
export function homePathFor(user) {
  switch (user?.role) {
    case "admin":
      return "/admin/dashboard";
    case "student":
      return "/student/dashboard";
    case "tutor":
      if (isTutorActive(user)) return "/tutor/dashboard";
      return user.tutor_status === "rejected"
        ? "/tutor/rejected"
        : "/tutor/home-pending";
    default:
      return "/login";
  }
}
