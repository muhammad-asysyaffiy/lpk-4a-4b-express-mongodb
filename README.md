# LKP 4A — RESTful API Ensiklopedia Tokoh Sejarah Dunia

Proyek praktikum Pertemuan 6 mata kuliah **Pemrograman Berbasis Platform** (Program Studi S1 Teknik Informatika, Universitas Muhammadiyah Cirebon). API ini dibangun menggunakan **Node.js** dan **Express.js** dengan penyimpanan data sementara (*in-memory array*).

## Cara Menjalankan Proyek

1. Masuk ke folder proyek dan instal dependensi:
   ```bash
   npm install
   ```
2. Jalankan server dalam mode pengembangan (auto-reload dengan Nodemon):
   ```bash
   npm run dev
   ```
3. Server aktif pada: `http://localhost:3000`

## Daftar Endpoint API

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tokoh` | Mengambil semua data tokoh (mendukung filter `?era=`, `?wilayah=`, `?search=`) | `200 OK` |
| `GET` | `/api/tokoh/:id` | Mengambil 1 data tokoh berdasarkan ID | `200 OK`, `400`, `404` |
| `POST` | `/api/tokoh` | Menambahkan data tokoh sejarah baru | `201 Created`, `400` |
| `PUT` | `/api/tokoh/:id` | Memperbarui data tokoh berdasarkan ID | `200 OK`, `400`, `404` |
| `DELETE` | `/api/tokoh/:id` | Menghapus data tokoh berdasarkan ID | `200 OK`, `400`, `404` |

## Contoh Request Body (`POST /api/tokoh`)

```json
{
  "nama": "Salahuddin Al-Ayyubi",
  "gelar": "Sultan Mesir dan Suriah",
  "era": "Pertengahan",
  "wilayah": "Timur Tengah",
  "tahunLahir": "1137 M",
  "tahunWafat": "1193 M",
  "ringkasan": "Pendiri Dinasti Ayyubiyah yang dikenal karena kepemimpinan militer dan sikap ksatrianya.",
  "kontribusiUtama": [
    "Menyatukan wilayah Mesir dan Suriah",
    "Membebaskan Yerusalem pada 1187 M"
  ]
}
```

## Validasi & Status Code
- `200 OK`: Permintaan `GET`, `PUT`, atau `DELETE` berhasil.
- `201 Created`: Data tokoh baru berhasil dibuat melalui `POST`.
- `400 Bad Request`: Field wajib kosong, format ID bukan angka, nilai `era` di luar (`Kuno`, `Pertengahan`, `Modern`), atau `kontribusiUtama` bukan array.
- `404 Not Found`: Data tokoh dengan ID yang diminta tidak ditemukan.