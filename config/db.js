const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`[DATABASE] MongoDB Bağlantısı Başarılı: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[HATA] MongoDB Bağlantısı Koptu: ${error.message}`);
    process.exit(1); // Hata varsa motoru güvenlice durdur
  }
};

module.exports = connectDB;