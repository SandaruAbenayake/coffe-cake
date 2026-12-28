import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import path from 'node:path';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';
import { csrfProtection } from './middleware/csrfMiddleware.js';
import { validateRequiredEnv } from './config/validateEnv.js';

validateRequiredEnv();
mongoose.set('sanitizeFilter', true);

const app = express();
const allowed = (process.env.CLIENT_URL || 'http://localhost:5173,http://localhost:5174').split(',').map(value => value.trim()).filter(Boolean);
const corsOptions = { origin(origin, callback) { if (!origin || allowed.includes(origin)) return callback(null, true); return callback(null, false); }, credentials: true, methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], allowedHeaders: ['Content-Type', 'Authorization'] };
app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors(corsOptions));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(cookieParser());
app.use(csrfProtection);
app.use('/uploads', express.static(path.resolve('uploads')));

const loginRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many login attempts. Try again later.' } });
const orderRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many order submissions. Try again later.' } });
app.use('/api/auth/login', loginRateLimit);
app.use('/api/orders', orderRateLimit);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/news', newsRoutes);
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use(errorMiddleware);

export default app;
