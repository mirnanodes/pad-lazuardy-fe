# Lazuardy Frontend

Frontend aplikasi bimbingan belajar yang mempertemukan siswa dengan tutor. Proyek tim.

**Stack:** Vue 3, Vite, Pinia, Vue Router, Tailwind CSS, FlyonUI

## Fitur

| Pengguna | Halaman |
|---|---|
| Siswa | Registrasi dengan OTP, dashboard, cari tutor, paket belajar, checkout, jadwal, presensi, ulasan |
| Tutor | Registrasi dan verifikasi, dashboard, ajuan belajar, daftar siswa, presensi |
| Admin | Dashboard, data siswa, data tutor, verifikasi tutor |

Tersedia juga reset password dengan OTP.

## Keterbatasan

Beberapa halaman sudah siap di frontend, tetapi backend-nya belum lengkap: booking jadwal,
presensi, detail siswa untuk tutor, dan login Google. Di halaman itu aplikasi menampilkan
pesan bahwa fitur belum tersedia. Data tutor di beranda masih contoh.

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

Perintah lain:

```bash
npm run lint    # cek kode dengan ESLint
npm test        # tes unit dengan Vitest
npm run build   # build production
```

Alamat backend diatur lewat `VITE_API_BASE_URL` di file `.env`.
`VITE_ADMIN_WHATSAPP` opsional, untuk tombol hubungi admin.

## Struktur

```
src/
├── services/     # semua akses API dan sesi login, lewat http.js
├── router/       # daftar halaman dan aturan akses per role
├── stores/       # data yang dipakai lintas halaman
├── composables/  # logika bersama (OTP, wilayah, tanggal lahir)
├── utils/        # fungsi murni: format, jadwal, validasi
├── components/
└── views/
```
