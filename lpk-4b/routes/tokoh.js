const express = require("express");
const router = express.Router();
const Tokoh = require("../models/Tokoh");

// 1. GET SEMUA TOKOH (Mendukung Filter Query: ?era=, ?wilayah=, ?search=)
router.get("/", async (req, res) => {
  try {
    const { era, wilayah, search } = req.query;
    const filter = {};

    if (era) {
      filter.era = new RegExp(`^${era}$`, "i");
    }

    if (wilayah) {
      filter.wilayah = new RegExp(wilayah, "i");
    }

    if (search) {
      filter.$or = [
        { nama: new RegExp(search, "i") },
        { gelar: new RegExp(search, "i") }
      ];
    }

    const daftarTokoh = await Tokoh.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      sukses: true,
      jumlah: daftarTokoh.length,
      data: daftarTokoh
    });
  } catch (err) {
    res.status(500).json({
      sukses: false,
      pesan: "Gagal mengambil data tokoh",
      error: err.message
    });
  }
});

// 2. GET 1 TOKOH BERDASARKAN _ID MONGODB
router.get("/:id", async (req, res) => {
  try {
    const tokoh = await Tokoh.findById(req.params.id);

    if (!tokoh) {
      return res.status(404).json({
        sukses: false,
        pesan: "Tokoh dengan ID tersebut tidak ditemukan"
      });
    }

    res.status(200).json({
      sukses: true,
      data: tokoh
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        sukses: false,
        pesan: "Format ID MongoDB tidak valid"
      });
    }
    res.status(500).json({
      sukses: false,
      pesan: "Terjadi kesalahan pada server",
      error: err.message
    });
  }
});

// 3. POST TAMBAH TOKOH BARU KE MONGODB
router.post("/", async (req, res) => {
  try {
    if (
      req.body.kontribusiUtama !== undefined &&
      !Array.isArray(req.body.kontribusiUtama)
    ) {
      return res.status(400).json({
        sukses: false,
        pesan: "Field kontribusiUtama harus berupa array string"
      });
    }

    const tokohBaru = await Tokoh.create(req.body);

    res.status(201).json({
      sukses: true,
      pesan: "Tokoh sejarah berhasil disimpan ke MongoDB",
      data: tokohBaru
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      const pesanError = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({
        sukses: false,
        pesan: pesanError.join("; ")
      });
    }
    res.status(500).json({
      sukses: false,
      pesan: "Gagal menyimpan data tokoh",
      error: err.message
    });
  }
});

// 4. PUT UPDATE DATA TOKOH DI MONGODB
router.put("/:id", async (req, res) => {
  try {
    if (
      req.body.kontribusiUtama !== undefined &&
      !Array.isArray(req.body.kontribusiUtama)
    ) {
      return res.status(400).json({
        sukses: false,
        pesan: "Field kontribusiUtama harus berupa array string"
      });
    }

    const tokohDiperbarui = await Tokoh.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!tokohDiperbarui) {
      return res.status(404).json({
        sukses: false,
        pesan: "Tokoh dengan ID tersebut tidak ditemukan"
      });
    }

    res.status(200).json({
      sukses: true,
      pesan: "Data tokoh sejarah berhasil diperbarui",
      data: tokohDiperbarui
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        sukses: false,
        pesan: "Format ID MongoDB tidak valid"
      });
    }
    if (err.name === "ValidationError") {
      const pesanError = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({
        sukses: false,
        pesan: pesanError.join("; ")
      });
    }
    res.status(500).json({
      sukses: false,
      pesan: "Gagal memperbarui data tokoh",
      error: err.message
    });
  }
});

// 5. DELETE HAPUS TOKOH DARI MONGODB
router.delete("/:id", async (req, res) => {
  try {
    const tokohTerhapus = await Tokoh.findByIdAndDelete(req.params.id);

    if (!tokohTerhapus) {
      return res.status(404).json({
        sukses: false,
        pesan: "Tokoh dengan ID tersebut tidak ditemukan"
      });
    }

    res.status(200).json({
      sukses: true,
      pesan: `Tokoh "${tokohTerhapus.nama}" berhasil dihapus dari MongoDB`
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({
        sukses: false,
        pesan: "Format ID MongoDB tidak valid"
      });
    }
    res.status(500).json({
      sukses: false,
      pesan: "Gagal menghapus data tokoh",
      error: err.message
    });
  }
});

module.exports = router;