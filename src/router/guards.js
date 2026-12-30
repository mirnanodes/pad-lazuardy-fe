import { getToken, getUser, homePathFor, isTutorActive } from "@/services/session";

/**
 * Menentukan apakah sebuah halaman boleh dibuka.
 * Aturannya ditulis di `meta` setiap route:
 * - `roles`: daftar role yang boleh masuk. Tanpa `roles`, halaman bersifat publik.
 * - `tutorStatus`: "active" untuk tutor terverifikasi, "waiting" untuk yang belum.
 * - `guestOnly`: hanya untuk pengunjung yang belum login.
 *
 * @returns {true | string | object} true jika boleh, selain itu tujuan pengalihan
 */
export function resolveAccess(to, { token, user }) {
  const { roles, tutorStatus, guestOnly } = to.meta;
  const loggedIn = Boolean(token && user?.role);

  if (guestOnly) return loggedIn && homePathFor(user) !== "/login" ? homePathFor(user) : true;
  if (!roles) return true;
  if (!loggedIn) return { path: "/login", query: { redirect: to.fullPath } };
  if (!roles.includes(user.role)) return homePathFor(user);

  const waiting = !isTutorActive(user);
  if (tutorStatus === "active" && waiting) return homePathFor(user);
  if (tutorStatus === "waiting" && !waiting) return homePathFor(user);
  return true;
}

export function setupGuards(router) {
  router.beforeEach((to) => resolveAccess(to, { token: getToken(), user: getUser() }));
}
