import express from 'express';
import { put } from '@vercel/blob';
import { protect, admin } from '../middleware/auth.middleware.js';
import { upload, buildFilename } from '../middleware/upload.middleware.js';

const router = express.Router();

router.post('/', protect, admin, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Please choose an image to upload.' });
    const filename = buildFilename(req.file.originalname);
    const blob = await put(`products/${filename}`, req.file.buffer, {
      access: 'public',
      contentType: req.file.mimetype,
    });
    res.status(201).json({ message: 'Image uploaded.', url: blob.url, filename });
  } catch (err) {
    next(err);
  }
});

router.post('/multiple', protect, admin, upload.array('images', 8), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please choose at least one image.' });
    }
    const urls = await Promise.all(
      req.files.map(async (f) => {
        const filename = buildFilename(f.originalname);
        const blob = await put(`products/${filename}`, f.buffer, {
          access: 'public',
          contentType: f.mimetype,
        });
        return { url: blob.url, filename };
      })
    );
    res.status(201).json({ message: 'Images uploaded.', files: urls });
  } catch (err) {
    next(err);
  }
});

router.post('/:folder', protect, admin, upload.array('images', 8), async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please choose at least one image.' });
    }
    const urls = await Promise.all(
      req.files.map(async (f) => {
        const filename = buildFilename(f.originalname);
        const blob = await put(`${req.params.folder}/${filename}`, f.buffer, {
          access: 'public',
          contentType: f.mimetype,
        });
        return { url: blob.url, filename };
      })
    );
    res.status(201).json({ message: 'Images uploaded.', files: urls });
  } catch (err) {
    next(err);
  }
});

export default router;
