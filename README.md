# 🌸 Diary App – Modul 10
### Authentication dan Authorization Menggunakan JWT

## 📌 Deskripsi

Diary App merupakan aplikasi mobile sederhana yang digunakan untuk mencatat aktivitas, pengalaman, dan perasaan sehari-hari. Aplikasi ini dikembangkan sebagai implementasi praktikum Modul 10 mengenai **Authentication dan Authorization**.

Aplikasi menggunakan React Native dan Expo sebagai frontend, Express.js sebagai backend, MySQL sebagai database, serta JSON Web Token (JWT) untuk sistem autentikasi dan otorisasi pengguna.

Setiap pengguna dapat membuat akun, login, dan mengelola catatan diary miliknya sendiri. Sistem dirancang agar pengguna hanya dapat mengakses dan mengubah data diary yang dimilikinya.

## ✨ Fitur Aplikasi

- **Register** – Membuat akun pengguna baru.
- **Login** – Masuk ke aplikasi menggunakan email dan password.
- **JWT Authentication** – Menggunakan token untuk memverifikasi identitas pengguna.
- **Secure Token Storage** – Menyimpan token login menggunakan Expo SecureStore.
- **Home** – Menampilkan daftar diary milik pengguna.
- **Create Diary** – Menambahkan catatan diary baru.
- **Detail Diary** – Melihat isi catatan secara lengkap.
- **Edit Diary** – Mengubah catatan yang telah dibuat.
- **Delete Diary** – Menghapus catatan diary.
- **Authorization** – Membatasi akses data agar pengguna hanya dapat mengelola diary miliknya sendiri.
- **Logout** – Keluar dari akun dan menghapus sesi login.

## 🛠️ Teknologi yang Digunakan

### Frontend
- React Native
- Expo SDK 58
- Expo Router
- Redux Toolkit
- React Redux
- Expo SecureStore
- TypeScript
- Expo Vector Icons

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS

### Tools
- Visual Studio Code
- XAMPP
- phpMyAdmin
- Postman
- Git
- GitHub

## 📱 Tampilan Aplikasi

### 1. Halaman Login
Halaman login digunakan untuk masuk ke aplikasi menggunakan email dan password yang telah terdaftar.

![Login](screenshots/login.jpeg)

### 2. Halaman Register
Halaman register digunakan untuk membuat akun baru agar pengguna dapat mengakses aplikasi Diary App.

![Register](screenshots/register.jpeg)

### 3. Halaman Home
Halaman utama menampilkan daftar catatan diary milik pengguna yang telah login.

![Home](screenshots/homee.jpeg)

### 4. Halaman Create Diary
Pengguna dapat membuat catatan baru dengan mengisi judul, tanggal, isi diary, dan mood.

![Create Diary](screenshots/create-diary.jpeg)

### 5. Halaman Detail Diary
Halaman detail menampilkan informasi lengkap dari catatan diary yang dipilih.

![Detail Diary](screenshots/detail-diary.jpeg)

### 6. Halaman Edit Diary
Pengguna dapat memperbarui isi catatan diary yang sudah dibuat sebelumnya.

![Edit Diary](screenshots/edit-diary.jpeg)

### 7. Fitur Delete Diary
Pengguna dapat menghapus catatan diary yang tidak diperlukan lagi.

![Delete Diary](screenshots/delete-diary.jpeg)

## 🔐 Authentication dan Authorization

Sistem keamanan aplikasi menggunakan JSON Web Token (JWT).

Authentication digunakan untuk memastikan identitas pengguna melalui proses login. Setelah login berhasil, backend memberikan token yang digunakan untuk mengakses endpoint yang memerlukan autentikasi.

Authorization digunakan untuk memastikan bahwa pengguna hanya dapat mengakses diary miliknya sendiri.

Implementasi keamanan meliputi:

- Password pengguna disimpan dalam bentuk hash menggunakan bcryptjs.
- Token JWT digunakan untuk memvalidasi sesi pengguna.
- Endpoint diary dilindungi oleh middleware autentikasi.
- Data diary dikaitkan dengan user ID.
- Pengguna tidak dapat mengakses diary milik pengguna lain.
- Token yang tidak valid akan ditolak oleh server.

## 🗂️ Struktur Project

```text
modul10/
├── diary-api10/
│   ├── src/
│   │   ├── auth.js
│   │   ├── db.js
│   │   ├── diaries.js
│   │   └── server.js
│   ├── schema.sql
│   ├── .env
│   └── package.json
│
└── diary-app10/
    ├── app/
    │   ├── (auth)/
    │   │   ├── login.tsx
    │   │   └── register.tsx
    │   ├── (private)/
    │   │   ├── index.tsx
    │   │   ├── create.tsx
    │   │   ├── detail/
    │   │   └── edit/
    │   └── _layout.tsx
    ├── src/
    │   ├── components/
    │   ├── api.ts
    │   ├── session.ts
    │   ├── authSlice.ts
    │   ├── diarySlice.ts
    │   ├── state.ts
    │   ├── store.ts
    │   └── ui.tsx
    ├── screenshots/
    ├── .env
    ├── .gitignore
    └── package.json
```

## ⚙️ Cara Menjalankan Backend

1. Pastikan Node.js dan XAMPP sudah terinstal.
2. Jalankan Apache dan MySQL melalui XAMPP.
3. Buat database `diary_app10` melalui phpMyAdmin.
4. Import file `schema.sql` ke database tersebut.
5. Buka folder backend:

```bash
cd C:\React-app\modul10\diary-api10
```

6. Instal dependencies:

```bash
npm install
```

7. Buat file `.env` dan sesuaikan konfigurasi database serta JWT secret.

8. Jalankan backend:

```bash
npm run dev
```

Backend berjalan pada port 3000.

## 📲 Cara Menjalankan Aplikasi Mobile

1. Pastikan backend sudah berjalan.
2. Buka terminal pada folder aplikasi mobile:

```bash
cd C:\React-app\modul10\diary-app10
```

3. Instal dependencies:

```bash
npm install
```

4. Buat file `.env` dan masukkan alamat IP laptop yang terhubung ke jaringan Wi-Fi yang sama dengan HP.

```env
EXPO_PUBLIC_API_URL=http://IP-LAPTOP:3000
```

5. Jalankan Expo:

```bash
npx expo start
```

6. Scan QR Code menggunakan Expo Go untuk membuka aplikasi di HP.

## 🧪 Pengujian

Pengujian dilakukan menggunakan Postman dan perangkat mobile.

Pengujian backend meliputi:

- Register pengguna baru.
- Login dan mendapatkan token JWT.
- Mengakses endpoint dengan token valid.
- Mengakses endpoint tanpa token.
- Mengakses endpoint dengan token tidak valid.
- Membuat, membaca, memperbarui, dan menghapus diary.
- Memastikan pengguna tidak dapat mengakses diary milik pengguna lain.

Pengujian mobile meliputi:

- Login dan register.
- Menampilkan daftar diary.
- Menambahkan diary baru.
- Melihat detail diary.
- Mengedit diary.
- Menghapus diary.
- Logout.

## 👩‍💻 Pengembang

**Nama:** Reva Dwi Nurrahma  
**Program Studi:** Teknik Informatika  
**NIM:** 2430511041  

## 📚 Praktikum

Modul 10 – Authentication dan Authorization  
Mata Kuliah Praktikum React Native

---

*Diary App dikembangkan sebagai project pembelajaran implementasi autentikasi, otorisasi, dan pengelolaan data menggunakan React Native, Express.js, MySQL, dan JWT.*
