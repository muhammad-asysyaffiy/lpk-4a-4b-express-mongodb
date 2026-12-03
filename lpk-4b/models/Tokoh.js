const mongoose = require("mongoose");

const tokohSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: [true, "Nama tokoh wajib diisi"],
      trim: true
    },
    gelar: {
      type: String,
      default: "-",
      trim: true
    },
    era: {
      type: String,
      required: [true, "Era sejarah wajib diisi"],
      enum: {
        values: ["Kuno", "Pertengahan", "Modern"],
        message: "Era tidak valid. Pilihan yang tersedia: Kuno, Pertengahan, Modern"
      }
    },
    wilayah: {
      type: String,
      required: [true, "Wilayah wajib diisi"],
      trim: true
    },
    tahunLahir: {
      type: String,
      default: "Tidak diketahui",
      trim: true
    },
    tahunWafat: {
      type: String,
      default: "Tidak diketahui",
      trim: true
    },
    ringkasan: {
      type: String,
      required: [true, "Ringkasan biografi wajib diisi"],
      trim: true
    },
    kontribusiUtama: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Tokoh", tokohSchema);