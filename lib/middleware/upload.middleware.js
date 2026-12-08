import multer from 'multer';
import path from 'path';

// Builds the same kind of unique, URL-safe filename the old disk storage
// used, now consumed by upload.routes.js as the Vercel Blob pathname.
export const buildFilename = (originalname) => {
  const ext = path.extname(originalname).toLowerCase();
  const base = path.basename(originalname, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  return `${base}-${unique}${ext}`;
};

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif|avif/;
  const okExt = allowed.test(path.extname(file.originalname).toLowerCase());
  const okMime = allowed.test(file.mimetype);
  if (okExt && okMime) cb(null, true);
  else cb(new Error('Only JPG, PNG, WebP, GIF and AVIF images are allowed.'));
};

// Buffers in memory instead of writing to disk — Vercel functions have no
// writable, persistent filesystem — then uploaded to Vercel Blob in the route.
export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: Number(process.env.MAX_FILE_UPLOAD) || 4 * 1024 * 1024 },
});
