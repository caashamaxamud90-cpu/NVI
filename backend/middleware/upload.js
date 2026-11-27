const path = require('path');
const multer = require('multer');
const { cloudinary, isCloudinaryEnabled } = require('../config/cloudinary');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) cb(null, true);
  else cb(new Error('Only image files are allowed'), false);
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

const processUploadedFiles = async (files) => {
  if (!files || !files.length) return [];

  if (!isCloudinaryEnabled()) {
    return files.map((f) => `/uploads/${f.filename}`);
  }

  const urls = [];
  for (const file of files) {
    const result = await cloudinary.uploader.upload(file.path, {
      folder: 'nvi',
    });
    urls.push(result.secure_url);
  }
  return urls;
};

module.exports = { upload, processUploadedFiles };