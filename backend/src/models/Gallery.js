import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  altText: { type: String, required: true, trim: true, minlength: 2, maxlength: 180 },
  category: { type: String, enum: ['shop', 'coffee', 'food', 'atmosphere', 'experiences'], required: true },
  imageUrl: { type: String, required: true, maxlength: 500 },
  isPublished: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0, min: 0, max: 9999 }
}, { timestamps: true });

gallerySchema.index({ isPublished: 1, sortOrder: 1, createdAt: -1 });
export default mongoose.model('Gallery', gallerySchema);
