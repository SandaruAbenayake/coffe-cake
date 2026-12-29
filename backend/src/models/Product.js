import mongoose from 'mongoose';
const variantSchema = new mongoose.Schema({ name: { type: String, enum: ['Regular', 'Large'], required: true }, price: { type: Number, min: 0, required: true }, isAvailable: { type: Boolean, default: true } }, { _id: false });
const temperatureSchema = new mongoose.Schema({ name: { type: String, enum: ['Hot', 'Cold'], required: true }, isAvailable: { type: Boolean, default: true } }, { _id: false });
const productSchema = new mongoose.Schema({ name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 }, slug: { type: String, unique: true, sparse: true, trim: true }, description: { type: String, default: '', maxlength: 500 }, category: { type: String, enum: ['Coffee','Cakes','Desserts','Short Eats'], required: true }, price: { type: Number, min: 0, required: true }, variants: { type: [variantSchema], default: [] }, temperatureOptions: { type: [temperatureSchema], default: [] }, imageUrl: { type: String, default: '', maxlength: 500 }, isAvailable: { type: Boolean, default: true }, isFeatured: { type: Boolean, default: false }, allowsCaption: { type: Boolean, default: false } }, { timestamps: true });
productSchema.index({ isAvailable: 1, createdAt: -1 });
productSchema.index({ category: 1, isAvailable: 1 });
export default mongoose.model('Product', productSchema);
