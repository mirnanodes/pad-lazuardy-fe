import { createRouter, createWebHistory } from "vue-router";
import { setUnauthorizedHandler } from "@/services/http";
import { setupGuards } from "./guards.js";

const student = { roles: ["student"] };
const tutor = { roles: ["tutor"], tutorStatus: "active" };
const waitingTutor = { roles: ["tutor"], tutorStatus: "waiting" };
const admin = { roles: ["admin"] };
const guest = { guestOnly: true };

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomePage.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/auth/LoginForm.vue"),
    meta: guest,
  },
  {
    path: "/choose-role",
    name: "ChooseRole",
    component: () => import("@/views/social/ChooseRole.vue"),
  },
  {
    path: "/verify-otp",
    name: "VerifyOtp",
    component: () => import("@/views/social/VerifyOtp.vue"),
  },
  {
    path: "/tutor/register",
    name: "RegisterTutor",
    component: () => import("@/views/tutor/RegisterTutor.vue"),
    meta: guest,
  },
  {
    path: "/tutor/register-lanjutan",
    name: "LanjutanTutor",
    component: () => import("@/views/tutor/LanjutanTutor.vue"),
    meta: guest,
  },
  {
    path: "/student/register",
    name: "Register",
    component: () => import("@/views/student/RegisterForm.vue"),
    meta: guest,
  },
  {
    path: "/student/register-lanjutan",
    name: "RegisterLanjutan",
    component: () => import("@/views/student/RegisterLanjutan.vue"),
    meta: guest,
  },
  {
    path: "/student/register-otp",
    name: "RegisterOtp",
    component: () => import("@/views/student/RegisterOtp.vue"),
    meta: guest,
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: () => import("@/views/auth/ForgotPassword.vue"),
    meta: guest,
  },
  {
    path: "/verify-reset-otp",
    name: "VerifyResetOTP",
    component: () => import("@/views/auth/VerifyResetOTP.vue"),
    meta: guest,
  },
  {
    path: "/reset-password",
    name: "ResetPassword",
    component: () => import("@/views/auth/ResetPassword.vue"),
    meta: guest,
  },
  {
    path: "/auth/callback",
    name: "AuthCallback",
    component: () => import("@/views/social/AuthCallback.vue"),
  },
  {
    path: "/student/dashboard",
    name: "DashboardPage",
    component: () => import("@/views/student/DashboardPage.vue"),
    meta: student,
  },
  {
    path: "/packages",
    name: "PackageListPage",
    component: () => import("@/views/packages/PackageListPage.vue"),
    meta: student,
  },
  { path: "/package/package-list", redirect: "/packages" },
  {
    path: "/student/schedule",
    name: "SchedulePage",
    component: () => import("@/views/student/SchedulePage.vue"),
    meta: student,
  },
  {
    path: "/student/attendance/:scheduleId",
    name: "AttendancePage",
    component: () => import("@/views/student/AttendancePage.vue"),
    meta: student,
  },
  {
    path: "/student/review/:tutorId",
    name: "ReviewPage",
    component: () => import("@/views/student/ReviewPage.vue"),
    meta: student,
  },
  {
    path: "/payment/checkout",
    name: "CheckoutPage",
    component: () => import("@/views/payment/CheckoutPage.vue"),
    meta: student,
  },
  {
    path: "/payment/success",
    name: "PaymentSuccess",
    component: () => import("@/views/payment/PaymentSuccess.vue"),
    meta: student,
  },
  {
    path: "/student/payment-history",
    name: "PaymentHistoryPage",
    component: () => import("@/views/student/PaymentHistoryPage.vue"),
    meta: student,
  },
  {
    path: "/student/profile-student",
    name: "ProfileStudent",
    component: () => import("@/views/student/ProfilePage.vue"),
    meta: student,
  },
  {
    path: "/student/edit-profile",
    name: "EditProfile",
    component: () => import("@/views/student/EditProfile.vue"),
    meta: student,
  },
  {
    path: "/tutors",
    name: "TutorList",
    component: () => import("@/views/tutors/TutorListPage.vue"),
    meta: student,
  },
  {
    path: "/tutors/tutor-detail",
    name: "TutorDetailPage",
    component: () => import("@/views/tutors/TutorDetailPage.vue"),
    meta: student,
  },
  {
    path: "/tutor/otp-tutor",
    name: "TutorOtp",
    component: () => import("@/views/tutor/TutorOtp.vue"),
    meta: guest,
  },
  {
    path: "/tutor/home-pending",
    name: "HomePending",
    component: () => import("@/views/tutor/HomePending.vue"),
    meta: waitingTutor,
  },
  {
    path: "/tutor/rejected",
    name: "TutorRejected",
    component: () => import("@/views/tutor/Rejected.vue"),
    meta: waitingTutor,
  },
  {
    path: "/tutor/dashboard",
    name: "DashboardTutor",
    component: () => import("@/views/tutor/DashboardTutor.vue"),
    meta: tutor,
  },
  {
    path: "/tutor/profile-tutor",
    name: "ProfileTutor",
    component: () => import("@/views/tutor/ProfilePage.vue"),
    meta: tutor,
  },
  {
    path: "/tutor/edit-profile",
    name: "EditProfileTutor",
    component: () => import("@/views/tutor/EditProfileTutor.vue"),
    meta: tutor,
  },
  {
    path: "/tutor/ajuan-belajar",
    name: "AjuanBelajar",
    component: () => import("@/views/tutor/AjuanBelajar.vue"),
    meta: tutor,
  },
  {
    path: "/tutor/data-siswa",
    name: "MyStudentPage",
    component: () => import("@/views/tutor/MyStudentPage.vue"),
    meta: tutor,
  },
  {
    path: "/tutor/absensi-student",
    name: "AbsensiStudent",
    component: () => import("@/views/tutor/AbsensiStudent.vue"),
    meta: tutor,
  },
  {
    path: "/admin/dashboard",
    name: "AdminDashboard",
    component: () => import("@/views/admin/DashboardAdmin.vue"),
    meta: admin,
  },
  {
    path: "/admin/kelola-tutor",
    name: "KelolaTutor",
    component: () => import("@/views/admin/KelolaTutor.vue"),
    meta: admin,
  },
  {
    path: "/admin/kelola-tutor/:id",
    name: "DetailKelolaTutor",
    component: () => import("@/views/admin/DetailKelolaTutor.vue"),
    meta: admin,
  },
  {
    path: "/admin/data-tutor",
    name: "DetailDataTutor",
    component: () => import("@/views/admin/DetailDataTutor.vue"),
    meta: admin,
  },
  {
    path: "/admin/data-siswa",
    name: "DetailDataSiswa",
    component: () => import("@/views/admin/DetailDataSiswa.vue"),
    meta: admin,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/NotFoundPage.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, saved) => saved || { top: 0 },
});

setupGuards(router);
setUnauthorizedHandler(() => {
  if (router.currentRoute.value.meta.roles) router.push("/login");
});

export default router;
