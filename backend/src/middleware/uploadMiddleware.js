import multer from 'multer';
import fs from 'fs';
import path from 'path';
import crypto from 'node:crypto';
const uploadDir = path.resolve('uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const extensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const storage = multer.diskStorage({ destination: (_req, _file, cb) => cb(null, uploadDir), filename: (_req, file, cb) => cb(null, `${crypto.randomBytes(16).toString('hex')}${extensions[file.mimetype] || ''}`) });
export const productImageUpload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (_req, file, cb) => {
  if (/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) return cb(null, true);
  const error = new Error('Unsupported image type');
  error.status = 400;
  return cb(error);
} });
