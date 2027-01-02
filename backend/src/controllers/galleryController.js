import Gallery from '../models/Gallery.js';

export async function listPublishedGallery(_req, res) {
  res.json(await Gallery.find({ isPublished: true }).sort({ sortOrder: 1, createdAt: -1 }).lean());
}

export async function listAllGallery(_req, res) {
  res.json(await Gallery.find().sort({ sortOrder: 1, createdAt: -1 }).lean());
}

function imageUrl(req) {
  return `${process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5050}`}/uploads/${req.file.filename}`;
}

export async function createGalleryImage(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  if (!payload.imageUrl) return res.status(400).json({ message: 'An image is required' });
  const item = await Gallery.create(payload);
  res.status(201).json(item);
}

export async function updateGalleryImage(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  const item = await Gallery.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true }).lean();
  if (!item) return res.status(404).json({ message: 'Gallery image not found' });
  res.json(item);
}

export async function deleteGalleryImage(req, res) {
  const item = await Gallery.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Gallery image not found' });
  res.status(204).end();
}
