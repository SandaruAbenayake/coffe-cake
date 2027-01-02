import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  quote: { type: String, required: true, trim: true, minlength: 5, maxlength: 500 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  imageUrl: { type: String, default: '', maxlength: 500 },
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0, min: 0, max: 9999 }
}, { timestamps: true });

testimonialSchema.index({ isPublished: 1, isFeatured: -1, sortOrder: 1, createdAt: -1 });
export default mongoose.model('Testimonial', testimonialSchema);
