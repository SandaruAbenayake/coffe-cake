import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  summary: { type: String, required: true, trim: true, maxlength: 500 },
  date: { type: Date, required: true },
  imageUrl: { type: String, default: '', maxlength: 500 },
  isPublished: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

newsSchema.index({ isPublished: 1, date: -1 });
newsSchema.index({ isFeatured: 1, date: -1 });

export default mongoose.model('News', newsSchema);
