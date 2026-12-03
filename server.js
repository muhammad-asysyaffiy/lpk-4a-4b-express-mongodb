const express = require("express");
const app = express();
const PORT = 3000;

// Middleware untuk membaca request body berformat JSON
app.use(express.json());

// Daftar era yang valid untuk validasi input
const ERA_VALID = ["Kuno", "Pertengahan", "Modern"];

// ===== DATA IN-MEMORY =====
let tokohList = [
  {
    id: 1,
    nama: "Alexander the Great",
    gelar: "Raja Makedonia",
    era: "Kuno",
    wilayah: "Eropa",
    tahunLahir: "356 SM",
    tahunWafat: "323 SM",
    ringkasan: "Panglima dan raja Makedonia yang membangun salah satu kekaisaran terbesar di dunia kuno.",
    kontribusiUtama: [
      "Menyatukan negara-kota Yunani",
      "Menaklukkan Kekaisaran Persia",
      "Menyebarkan budaya Helenistik"
    ]
  },
  {
    id: 2,
    nama: "Julius Caesar",
    gelar: "Diktator Republik Romawi",
    era: "Kuno",
    wilayah: "Eropa",
    tahunLahir: "100 SM",
    tahunWafat: "44 SM",
    ringkasan: "Jenderal dan negarawan Romawi yang berperan penting dalam transisi dari Republik menuju Kekaisaran Romawi.",
    kontribusiUtama: [
      "Penaklukan Galia",
      "Reformasi Kalender Julian",
      "Reformasi sosial dan politik Romawi"
    ]
  },
  {
    id: 3,
    nama: "Al-Kindi",
    gelar: "Filsuf Bangsa Arab",
    era: "Pertengahan",
    wilayah: "Timur Tengah",
    tahunLahir: "801 M",
    tahunWafat: "873 M",
    ringkasan: "Polimatik Muslim pelopor filsafat Islam, matematika, kriptografi, dan ilmu pengetahuan di Baitul Hikmah.",
    kontribusiUtama: [
      "Perintis analisis frekuensi dalam kriptografi",
      "Memperkenalkan sistem angka India ke dunia Islam",
      "Menulis ratusan karya filsafat, optik, dan kedokteran"
    ]
  },
  {
    id: 4,
    nama: "Napoleon Bonaparte",
    gelar: "Kaisar Prancis",
    era: "Modern",
    wilayah: "Eropa",
    tahunLahir: "1769 M",
    tahunWafat: "1821 M",
    ringkasan: "Pemimpin militer dan politik Prancis yang mendominasi daratan Eropa pada awal abad ke-19.",
    kontribusiUtama: [
      "Penyusunan Kode Napoleon (hukum sipil modern)",
      "Reformasi sistem pendidikan dan administrasi Prancis",
      "Inovasi strategi militer modern"
    ]
  }
];

let nextId = 5;

// ===== ROOT ENDPOINT =====
app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "Selamat datang di API Ensiklopedia Tokoh Sejarah Dunia (LKP 4A)",
    endpoints: {
      semuaTokoh: "GET /api/tokoh",
      detailTokoh: "GET /api/tokoh/:id",
      tambahTokoh: "POST /api/tokoh",
      updateTokoh: "PUT /api/tokoh/:id",
      hapusTokoh: "DELETE /api/tokoh/:id"
    }
  });
});

// ===== 1. GET SEMUA TOKOH (Mendukung Filter Query: ?era=, ?wilayah=, ?search=) =====
app.get("/api/tokoh", (req, res) => {
  const { era, wilayah, search } = req.query;
  let hasil = [...tokohList];

  if (era) {
    hasil = hasil.filter(
      (t) => t.era.toLowerCase() === era.toLowerCase()
    );
  }

  if (wilayah) {
    hasil = hasil.filter((t) =>
      t.wilayah.toLowerCase().includes(wilayah.toLowerCase())
    );
  }

  if (search) {
    const kataKunci = search.toLowerCase();
    hasil = hasil.filter(
      (t) =>
        t.nama.toLowerCase().includes(kataKunci) ||
        t.gelar.toLowerCase().includes(kataKunci)
    );
  }

  res.status(200).json({
    sukses: true,
    jumlah: hasil.length,
    data: hasil
  });
});

// ===== 2. GET 1 TOKOH BERDASARKAN ID =====
app.get("/api/tokoh/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID harus berupa angka yang valid"
    });
  }

  const tokoh = tokohList.find((t) => t.id === id);

  if (!tokoh) {
    return res.status(404).json({
      sukses: false,
      pesan: `Tokoh dengan ID ${id} tidak ditemukan`
    });
  }

  res.status(200).json({
    sukses: true,
    data: tokoh
  });
});

// ===== 3. POST TAMBAH TOKOH BARU =====
app.post("/api/tokoh", (req, res) => {
  const {
    nama,
    gelar,
    era,
    wilayah,
    tahunLahir,
    tahunWafat,
    ringkasan,
    kontribusiUtama
  } = req.body;

  // Validasi field wajib
  if (!nama || !era || !wilayah || !ringkasan) {
    return res.status(400).json({
      sukses: false,
      pesan: "Field nama, era, wilayah, dan ringkasan wajib diisi"
    });
  }

  // Validasi enum era
  if (!ERA_VALID.includes(era)) {
    return res.status(400).json({
      sukses: false,
      pesan: `Era tidak valid. Pilihan yang tersedia: ${ERA_VALID.join(", ")}`
    });
  }

  // Validasi tipe array untuk kontribusiUtama jika diisi
  if (kontribusiUtama !== undefined && !Array.isArray(kontribusiUtama)) {
    return res.status(400).json({
      sukses: false,
      pesan: "Field kontribusiUtama harus berupa array string"
    });
  }

  const tokohBaru = {
    id: nextId++,
    nama: nama.trim(),
    gelar: gelar ? gelar.trim() : "-",
    era,
    wilayah: wilayah.trim(),
    tahunLahir: tahunLahir || "Tidak diketahui",
    tahunWafat: tahunWafat || "Tidak diketahui",
    ringkasan: ringkasan.trim(),
    kontribusiUtama: kontribusiUtama || []
  };

  tokohList.push(tokohBaru);

  res.status(201).json({
    sukses: true,
    pesan: "Tokoh sejarah berhasil ditambahkan",
    data: tokohBaru
  });
});

// ===== 4. PUT UPDATE DATA TOKOH =====
app.put("/api/tokoh/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID harus berupa angka yang valid"
    });
  }

  const tokoh = tokohList.find((t) => t.id === id);

  if (!tokoh) {
    return res.status(404).json({
      sukses: false,
      pesan: `Tokoh dengan ID ${id} tidak ditemukan`
    });
  }

  const {
    nama,
    gelar,
    era,
    wilayah,
    tahunLahir,
    tahunWafat,
    ringkasan,
    kontribusiUtama
  } = req.body;

  if (era !== undefined && !ERA_VALID.includes(era)) {
    return res.status(400).json({
      sukses: false,
      pesan: `Era tidak valid. Pilihan yang tersedia: ${ERA_VALID.join(", ")}`
    });
  }

  if (kontribusiUtama !== undefined && !Array.isArray(kontribusiUtama)) {
    return res.status(400).json({
      sukses: false,
      pesan: "Field kontribusiUtama harus berupa array string"
    });
  }

  if (nama !== undefined) tokoh.nama = nama.trim();
  if (gelar !== undefined) tokoh.gelar = gelar.trim();
  if (era !== undefined) tokoh.era = era;
  if (wilayah !== undefined) tokoh.wilayah = wilayah.trim();
  if (tahunLahir !== undefined) tokoh.tahunLahir = tahunLahir;
  if (tahunWafat !== undefined) tokoh.tahunWafat = tahunWafat;
  if (ringkasan !== undefined) tokoh.ringkasan = ringkasan.trim();
  if (kontribusiUtama !== undefined) tokoh.kontribusiUtama = kontribusiUtama;

  res.status(200).json({
    sukses: true,
    pesan: "Data tokoh sejarah berhasil diperbarui",
    data: tokoh
  });
});

// ===== 5. DELETE HAPUS TOKOH =====
app.delete("/api/tokoh/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({
      sukses: false,
      pesan: "ID harus berupa angka yang valid"
    });
  }

  const exists = tokohList.some((t) => t.id === id);

  if (!exists) {
    return res.status(404).json({
      sukses: false,
      pesan: `Tokoh dengan ID ${id} tidak ditemukan`
    });
  }

  tokohList = tokohList.filter((t) => t.id !== id);

  res.status(200).json({
    sukses: true,
    pesan: `Tokoh dengan ID ${id} berhasil dihapus`
  });
});

// Handler jika endpoint tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    sukses: false,
    pesan: "Endpoint tidak ditemukan"
  });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});