const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Fotoğrafların Cloudinary içinde hangi klasöre gideceğini ve formatını belirliyoruz
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'x5warfare_archive', // Bulutta bu isimde bir klasör açılacak
    allowed_formats: ['jpg', 'png', 'webp', 'jpeg'],
    transformation: [{ width: 2000, crop: 'limit' }] // Fotoğrafları çok devasa ise optimize eder
  },
});

const upload = multer({ storage: storage });

module.exports = upload;