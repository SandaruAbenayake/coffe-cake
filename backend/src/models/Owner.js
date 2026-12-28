import mongoose from 'mongoose';
const ownerSchema = new mongoose.Schema({ username: { type: String, unique: true, required: true, trim: true, minlength: 3, maxlength: 80 }, passwordHash: { type: String, required: true }, role: { type: String, enum: ['owner'], default: 'owner', required: true }, tokenVersion: { type: Number, min: 0, default: 0 }, failedLoginCount: { type: Number, min: 0, default: 0 }, lockedUntil: { type: Date, default: null } }, { timestamps: true });
export default mongoose.model('Owner', ownerSchema);
