import News from '../models/News.js';

export async function listPublishedNews(_req, res) {
  res.json(await News.find({ isPublished: true }).sort({ isFeatured: -1, date: -1 }).lean());
}

export async function listAllNews(_req, res) {
  res.json(await News.find().sort({ isFeatured: -1, date: -1, createdAt: -1 }).lean());
}

function imageUrl(req) {
  return `${process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5050}`}/uploads/${req.file.filename}`;
}

export async function createNews(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  const item = await News.create(payload);
  res.status(201).json(item);
}

export async function updateNews(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  const item = await News.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true }).lean();
  if (!item) return res.status(404).json({ message: 'News item not found' });
  res.json(item);
}

export async function deleteNews(req, res) {
  const item = await News.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'News item not found' });
  res.status(204).end();
}
