# Lazuardy Frontend

Frontend aplikasi bimbingan belajar yang mempertemukan siswa dengan tutor. Proyek tim.

**Stack:** Vue 3, Vite, Pinia, Vue Router, Axios, Tailwind CSS, FlyonUI

## Fitur

| Pengguna | Halaman |
|---|---|
| Siswa | Registrasi dengan OTP, dashboard, cari tutor, paket belajar, checkout, jadwal, presensi, ulasan |
| Tutor | Registrasi dan verifikasi, dashboard, ajuan belajar, daftar siswa, presensi |
| Admin | Dashboard, data siswa, data tutor, verifikasi tutor |

Tersedia juga login Google dan reset password dengan OTP.

## Kontribusi saya

Merombak tampilan halaman siswa dan tutor, termasuk beranda, login, registrasi,
dashboard, profil, dan jadwal (37 file). Fitur awal dan integrasi API dikerjakan
anggota tim lain, dan riwayatnya ada di daftar commit.

## Menjalankan

Butuh Node.js dan [backend Lazuardy](https://github.com/RakanAja05/PAD_Lazuardy_BE)
yang berjalan di `http://127.0.0.1:8000`.

```bash
git clone https://github.com/mirnanodes/pad-lazuardy-fe.git
cd pad-lazuardy-fe
npm install
npm run dev
```

Build production:

```bash
npm run build
```
