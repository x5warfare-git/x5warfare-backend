require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Rota dosyalarımızı içeri aktarıyoruz
const productRoutes = require('./routes/productRoutes');

const app = express();
connectDB();

app.use(express.json());
app.use(cors());

// YENİ SATIR: Gelen '/api/products' isteklerini bizim kapılara yönlendir
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.json({ message: "X5WARFARE Archive API is running." });
});


app.use((err, req, res, next) => {
  // Hatayı tüm çıplaklığıyla arka plan terminaline yazdırır (artık [object Object] görmeyeceğiz)
  console.error("[KARA KUTU DEŞİFRE ETTİ]:", err);
  res.status(500).json({ 
    success: false, 
    message: err.message || "Bulut yükleme işlemi sırasında kurye kaza yaptı." 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[SYSTEM] X5WARFARE API Motoru Port ${PORT} üzerinde ateşlendi.`);
});