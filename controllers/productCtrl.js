const Product = require('../models/Product');

// 1. YENİ ÜRÜN EKLEME (CREATE)
exports.createProduct = async (req, res) => {
    try {
        // req.files içinde Cloudinary'den gelen güvenli linkler olacak
        const imageUrls = req.files.map(file => file.path);

        // Form verilerini ve buluttan gelen resim yollarını birleştiriyoruz
        const productData = {
            ...req.body,
            images: imageUrls
        };

        const newProduct = new Product(productData);
        const savedProduct = await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Ürün ve fotoğraflar başarıyla arşive yüklendi.",
            data: savedProduct
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 2. TÜM ARŞİVİ GETİRME (READ)
exports.getProducts = async (req, res) => {
    try {
        const { category } = req.query; // URL'den ?category=tops şeklinde gelecek
        let query = {};

        if (category) {
            query.category = category; // Eğer kategori belirtilmişse sadece onu ara
        }

        const products = await Product.find(query).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. TEK BİR ÜRÜNÜ GETİRME (Detay sayfası için)
exports.getSingleProduct = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("[API] Detay isteği geldi, ID:", id);

        // MongoDB ID formatı kontrolü
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ success: false, message: 'Geçersiz ID formatı.' });
        }

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Ürün bulunamadı.' });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        console.error("[HATA]", error.message);
        res.status(500).json({ success: false, message: "Sunucu hatası." });
    }
};

// 4. ÜRÜN SİLME (DELETE)
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: "Eser arşivden kalıcı olarak silindi." });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// 5. ÜRÜN GÜNCELLEME (UPDATE) - YENİ EKLENEN KISIM
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        // MongoDB ID formatı kontrolü
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ success: false, message: 'Geçersiz ID formatı.' });
        }

        const { title, brand, description, format, category } = req.body;

        // FormData'dan gelen "details" dizisini yeniden inşa etme
        let parsedDetails = [];
        for (const key in req.body) {
            if (key.startsWith('details[')) {
                const match = key.match(/details\[(\d+)\]\[(label|value)\]/);
                if (match) {
                    const index = parseInt(match[1], 10);
                    const field = match[2];
                    if (!parsedDetails[index]) parsedDetails[index] = {};
                    parsedDetails[index][field] = req.body[key];
                }
            }
        }
        // Eğer aralarda boşluk oluştuysa onları filtrele
        parsedDetails = parsedDetails.filter(d => d != null);

        // Güncellenecek veri paketini hazırlıyoruz
        const updateData = {
            title,
            brand,
            description,
            format,
            category,
            details: parsedDetails
        };

        // Eğer YENİ FOTOĞRAFLAR (Cloudinary'den) geldiyse, pakete ekle
        // req.files boşsa eski fotoğraflar aynen korunur.
        if (req.files && req.files.length > 0) {
            updateData.images = req.files.map(file => file.path);
        }

        // Veritabanını güncelle ve { new: true } ile güncellenmiş halini döndür
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ success: false, message: "Eser bulunamadı." });
        }

        res.status(200).json({
            success: true,
            message: "Eser başarıyla güncellendi.",
            data: updatedProduct
        });

    } catch (error) {
        console.error("[GÜNCELLEME HATASI]", error.message);
        res.status(500).json({ success: false, message: "Sunucu hatası." });
    }
};