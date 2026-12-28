import fs from 'node:fs';

const signatures = {
  jpeg: buffer => buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
  png: buffer => buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  gif: buffer => buffer.subarray(0, 6).toString('ascii') === 'GIF87a' || buffer.subarray(0, 6).toString('ascii') === 'GIF89a',
  webp: buffer => buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP'
};

function matchesContent(file) {
  const buffer = fs.readFileSync(file.path);
  if (file.mimetype === 'image/jpeg') return signatures.jpeg(buffer);
  if (file.mimetype === 'image/png') return signatures.png(buffer);
  if (file.mimetype === 'image/gif') return signatures.gif(buffer);
  if (file.mimetype === 'image/webp') return signatures.webp(buffer);
  return false;
}

export function validateUploadedImage(req, res, next) {
  if (!req.file) return next();
  if (matchesContent(req.file)) return next();

  fs.unlinkSync(req.file.path);
  return res.status(400).json({ message: 'Uploaded file content is not a supported image' });
}
