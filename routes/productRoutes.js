const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productCtrl');
const upload = require('../middleware/upload');

// 1. Yeni Ürün Ekleme (POST) - Kurye (Multer) ile birlikte
router.post('/', upload.array('images', 5), productCtrl.createProduct);

// 2. Tüm Ürünleri Getirme (GET) - Filtreleme destekli
router.get('/', productCtrl.getProducts);

// 3. Tekil Ürün Detayı (GET)
router.get('/:id', productCtrl.getSingleProduct);

// --- YÖNETİM ROTALARI ---

// 4. Ürün Güncelleme (PUT) - SADECE BU SATIR KALMALI!
router.put('/:id', upload.array('images', 5), productCtrl.updateProduct);

// 5. Ürün Silme (DELETE)
router.delete('/:id', productCtrl.deleteProduct);

module.exports = router;