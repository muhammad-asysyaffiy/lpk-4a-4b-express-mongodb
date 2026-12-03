# RESTful API Ensiklopedia Tokoh Sejarah Dunia (Pertemuan 6 & 7)

Repositori ini berisi proyek praktikum Pemrograman Berbasis Platform (PBP) yang mengimplementasikan pengembangan **RESTful API** menggunakan **Node.js** dan **Express.js** secara bertahap, mulai dari penyimpanan sementara (*in-memory*) pada Pertemuan 6 hingga integrasi database persisten **MongoDB Atlas** menggunakan **Mongoose** pada Pertemuan 7.

**Identitas Praktikan:**
- **Nama:** Muhammad Asy Syaffiy
- **NIM:** 240511097
- **Kelas:** TI24B

---

## Perbandingan Versi Proyek

| Aspek | Pertemuan 6 (`lpk-4a/`) | Pertemuan 7 (`lpk-4b/`) |
| :--- | :--- | :--- |
| **Penyimpanan Data** | Array *in-memory* (hilang saat server di-restart) | MongoDB Atlas (persisten di cloud, DB `ensiklopedia_tokoh`, koleksi `tokohs`) |
| **ODM / Validasi** | Validasi manual di handler Express | Mongoose Schema (`models/Tokoh.js`) dengan validasi `required`, `enum`, dan `timestamps` |
| **Format ID** | Integer sekuensial (`1`, `2`, `3`, ...) | MongoDB `ObjectId` 24 karakter (`_id`) |
| **Arsitektur Kode** | Single-file (`server.js`) | Modular (`server.js`, `models/Tokoh.js`, `routes/tokoh.js`) |
| **Konfigurasi Rahasia** | Tidak diperlukan | Variabel lingkungan via `dotenv` (`.env` diabaikan Git, template di `.env.example`) |

---

## Struktur Proyek

```text
.
├── .gitignore                # Mengabaikan node_modules/ dan .env di seluruh subfolder
├── README.md                 # Dokumentasi utama repositori (Pertemuan 6 & 7)
├── lpk-4a/                   # Pertemuan 6: Express.js (In-Memory)
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md             # Dokumentasi khusus LKP 4A
│   └── server.js
└── lpk-4b/                   # Pertemuan 7: Express.js + MongoDB Atlas (Mongoose)
    ├── .env.example          # Template variabel environment (tanpa kredensial asli)
    ├── package.json
    ├── package-lock.json
    ├── server.js             # Entry point server & koneksi MongoDB Atlas
    ├── models/
    │   └── Tokoh.js          # Skema & validasi Mongoose (dengan timestamps)
    └── routes/
        └── tokoh.js          # Endpoint CRUD async/await & error handling
```

---

## Teknologi yang Digunakan

- **Runtime & Framework:** Node.js, Express.js
- **Database & ODM:** MongoDB Atlas, Mongoose
- **Konfigurasi & Dev Tools:** `dotenv`, `nodemon`, Thunder Client

---

## Cara Menjalankan Proyek

### 1. Menjalankan Versi Pertemuan 6 — In-Memory (`lpk-4a`)
```bash
cd lpk-4a
npm install
npm run dev
```

### 2. Menjalankan Versi Pertemuan 7 — MongoDB Atlas (`lpk-4b`)
```bash
cd lpk-4b
npm install
```
Buat file `.env` di dalam folder `lpk-4b/` berdasarkan `.env.example`:
```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/ensiklopedia_tokoh?retryWrites=true&w=majority
```
Kemudian jalankan server:
```bash
npm run dev
```
Server akan berjalan di `http://localhost:3000` dengan pesan `Terhubung ke MongoDB Atlas!`.

---

## Daftar Endpoint API

Base URL: `http://localhost:3000`

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Informasi API dan daftar endpoint | `200 OK` |
| `GET` | `/api/tokoh` | Mengambil seluruh data tokoh (mendukung filter `?era=`, `?wilayah=`, `?search=`) | `200 OK`, `500` |
| `GET` | `/api/tokoh/:id` | Mengambil detail satu tokoh berdasarkan ID / `_id` | `200 OK`, `400`, `404` |
| `POST` | `/api/tokoh` | Menambahkan data tokoh sejarah baru | `201 Created`, `400` |
| `PUT` | `/api/tokoh/:id` | Memperbarui data tokoh berdasarkan ID / `_id` | `200 OK`, `400`, `404` |
| `DELETE` | `/api/tokoh/:id` | Menghapus data tokoh berdasarkan ID / `_id` | `200 OK`, `400`, `404` |

---

## Contoh Request & Response (`lpk-4b`)

### Request Body (`POST /api/tokoh`)
```json
{
  "nama": "Alexander the Great",
  "gelar": "Raja Makedonia",
  "era": "Kuno",
  "wilayah": "Eropa",
  "tahunLahir": "356 SM",
  "tahunWafat": "323 SM",
  "ringkasan": "Panglima dan raja Makedonia yang membangun salah satu kekaisaran terbesar di dunia kuno.",
  "kontribusiUtama": [
    "Menyatukan negara-kota Yunani",
    "Menaklukkan Kekaisaran Persia",
    "Menyebarkan budaya Helenistik"
  ]
}
```

### Contoh Response (`201 Created`)
```json
{
  "sukses": true,
  "pesan": "Tokoh sejarah berhasil disimpan ke MongoDB",
  "data": {
    "_id": "6b1180c530855142efa22493",
    "nama": "Alexander the Great",
    "gelar": "Raja Makedonia",
    "era": "Kuno",
    "wilayah": "Eropa",
    "tahunLahir": "356 SM",
    "tahunWafat": "323 SM",
    "ringkasan": "Panglima dan raja Makedonia yang membangun salah satu kekaisaran terbesar di dunia kuno.",
    "kontribusiUtama": [
      "Menyatukan negara-kota Yunani",
      "Menaklukkan Kekaisaran Persia",
      "Menyebarkan budaya Helenistik"
    ],
    "createdAt": "2026-12-03T14:46:29.985Z",
    "updatedAt": "2026-12-03T14:46:29.985Z",
    "__v": 0
  }
}
```

---

## Validasi & Penanganan Error

- **`200 OK`**: Permintaan `GET`, `PUT`, atau `DELETE` berhasil diproses.
- **`201 Created`**: Dokumen tokoh baru berhasil dibuat melalui `POST`.
- **`400 Bad Request`**: Field wajib (`nama`, `era`, `wilayah`, `ringkasan`) kosong, nilai `era` di luar pilihan (`Kuno`, `Pertengahan`, `Modern`), `kontribusiUtama` bukan array, atau format `ObjectId` MongoDB tidak valid (`CastError`).
- **`404 Not Found`**: Data tokoh dengan ID yang diminta tidak ditemukan atau endpoint tidak tersedia.
- **`500 Internal Server Error`**: Terjadi kegagalan tak terduga pada server atau koneksi database.