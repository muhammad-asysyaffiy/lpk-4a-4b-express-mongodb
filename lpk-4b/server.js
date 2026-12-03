require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const tokohRoutes = require("./routes/tokoh");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pembaca JSON
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    sukses: true,
    pesan: "API Ensiklopedia Tokoh Sejarah Dunia terintegrasi MongoDB Atlas (LKP 4B)",
    endpoints: {
      semuaTokoh: "GET /api/tokoh",
      detailTokoh: "GET /api/tokoh/:id",
      tambahTokoh: "POST /api/tokoh",
      updateTokoh: "PUT /api/tokoh/:id",
      hapusTokoh: "DELETE /api/tokoh/:id"
    }
  });
});

// Mount router tokoh
app.use("/api/tokoh", tokohRoutes);

// Handler endpoint tidak ditemukan
app.use((req, res) => {
  res.status(404).json({
    sukses: false,
    pesan: "Endpoint tidak ditemukan"
  });
});

// Koneksi ke MongoDB Atlas lalu jalankan server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Terhubung ke MongoDB Atlas!");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Gagal terhubung ke MongoDB:", err.message);
    process.exit(1);
  });
  