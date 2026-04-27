const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Ürün adı zorunludur.'],
    trim: true
  },
  brand: {
    type: String,
    default: 'X5WARFARE', // Girilmezse markamız varsayılan olur
    uppercase: true
  },
  description: {
    type: String,
    required: [true, 'Ürün manifestosu/açıklaması zorunludur.']
  },
  // Detaylar kısmı: Beden, Renk, Materyal gibi esnek eklentiler için
  details: [{
    label: { type: String, uppercase: true }, // Örn: COLOR
    value: { type: String, uppercase: true }  // Örn: PITCH BLACK
  }],
  // Cloudinary'den gelecek yüksek çözünürlüklü fotoğraf linkleri
  images: [{
    type: String,
    required: true
  }],
  category: { 
    type: String, 
    required: true,
    enum: ['outerwear', 'tops', 'bottoms', 'footwear', 'accessories'] // Kategorilerimiz
  },
  // Masonry Grid (Vitrin) için görselin ne kadar yer kaplayacağı
  format: {
    type: String,
    enum: ['tall', 'square', 'wide'],
    default: 'tall'
  },
  isArchived: {
    type: Boolean,
    default: true // Sitemiz satılık olmadığı için hepsi arşiv statüsünde
  }
}, {
  timestamps: true // Ürünün ne zaman eklendiğini otomatik kaydeder
});

module.exports = mongoose.model('Product', productSchema);