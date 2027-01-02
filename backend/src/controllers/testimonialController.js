import Testimonial from '../models/Testimonial.js';

export async function listPublishedTestimonials(_req, res) {
  res.json(await Testimonial.find({ isPublished: true }).sort({ isFeatured: -1, sortOrder: 1, createdAt: -1 }).lean());
}

export async function listAllTestimonials(_req, res) {
  res.json(await Testimonial.find().sort({ isFeatured: -1, sortOrder: 1, createdAt: -1 }).lean());
}

function imageUrl(req) {
  return `${process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 5050}`}/uploads/${req.file.filename}`;
}

export async function createTestimonial(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  const item = await Testimonial.create(payload);
  res.status(201).json(item);
}

export async function updateTestimonial(req, res) {
  const payload = { ...req.body };
  if (req.file) payload.imageUrl = imageUrl(req);
  const item = await Testimonial.findByIdAndUpdate(req.params.id, payload, { new: true, runValidators: true }).lean();
  if (!item) return res.status(404).json({ message: 'Testimonial not found' });
  res.json(item);
}

export async function deleteTestimonial(req, res) {
  const item = await Testimonial.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Testimonial not found' });
  res.status(204).end();
}
