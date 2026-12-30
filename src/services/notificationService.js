import { api } from "./http";

export async function getNotifications(page = 1) {
  const { data } = await api("/notifications", { params: { page } });
  return {
    items: data.notifications,
    currentPage: data.pagination.current_page,
    lastPage: data.pagination.last_page,
  };
}

export async function getUnreadCount() {
  const { data } = await api("/notifications/unread-count");
  return data.unread_count;
}

export const markAsRead = (id) => api(`/notifications/${id}/read`, { method: "PATCH" });
