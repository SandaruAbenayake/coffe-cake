import { z } from 'zod';
export const loginSchema = z.object({ username: z.string().trim().min(3).max(80), password: z.string().min(8).max(200) }).strict();
const booleanField = z.preprocess(value => value === 'false' ? false : value === 'true' ? true : value, z.boolean());
const jsonField = schema => z.preprocess(value => { if (typeof value !== 'string') return value; try { return JSON.parse(value); } catch { return value; } }, schema);
const variantsField = jsonField(z.array(z.object({ name: z.enum(['Regular', 'Large']), price: z.coerce.number().int().nonnegative(), isAvailable: booleanField.optional().default(true) }).strict()).max(2).default([]));
const temperatureOptionsField = jsonField(z.array(z.object({ name: z.enum(['Hot', 'Cold']), isAvailable: booleanField.optional().default(true) }).strict()).max(2).default([]));
export const productSchema = z.object({ name: z.string().trim().min(2).max(120), description: z.string().trim().max(500).optional().default(''), category: z.enum(['Coffee','Cakes','Desserts','Short Eats']), price: z.coerce.number().int().nonnegative(), variants: variantsField, temperatureOptions: temperatureOptionsField, imageUrl: z.string().url().optional().or(z.literal('')), isAvailable: booleanField.optional().default(true), isFeatured: booleanField.optional().default(false), allowsCaption: booleanField.optional().default(false) }).strict();
export const productUpdateSchema = productSchema.partial();
const branchSchema = z.object({ name: z.string().trim().min(1).max(120), address: z.string().trim().max(300).default(''), hours: z.string().trim().max(160).default(''), map: z.string().url().optional().or(z.literal('')).default('') }).strict();
export const settingsSchema = z.object({ snowEnabled: z.coerce.boolean().default(false), keviliEnabled: z.coerce.boolean().default(false), announcement: z.string().trim().max(300).default(''), branches: z.array(branchSchema).max(20).default([]), hours: z.string().trim().max(160).default('Hours to be confirmed') }).strict();
export const newsSchema = z.object({ title: z.string().trim().min(2).max(160), summary: z.string().trim().min(2).max(500), date: z.coerce.date().refine(value => !Number.isNaN(value.getTime()), 'Use a valid date'), imageUrl: z.string().url().optional().or(z.literal('')).default(''), isPublished: z.coerce.boolean().default(true), isFeatured: z.coerce.boolean().default(false) }).strict();
export const newsUpdateSchema = newsSchema.partial().strict();
const rating = z.coerce.number().int().min(1).max(5);
export const testimonialSchema = z.object({ name: z.string().trim().min(2).max(100), quote: z.string().trim().min(5).max(500), rating, imageUrl: z.string().url().optional().or(z.literal('')).default(''), isPublished: z.coerce.boolean().default(true), isFeatured: z.coerce.boolean().default(false), sortOrder: z.coerce.number().int().min(0).max(9999).default(0) }).strict();
export const testimonialUpdateSchema = testimonialSchema.partial().strict();
export const gallerySchema = z.object({ title: z.string().trim().min(2).max(120), altText: z.string().trim().min(2).max(180), category: z.enum(['shop','coffee','food','atmosphere','experiences']), imageUrl: z.string().url().optional().or(z.literal('')).default(''), isPublished: z.coerce.boolean().default(true), sortOrder: z.coerce.number().int().min(0).max(9999).default(0) }).strict();
export const galleryUpdateSchema = gallerySchema.partial().strict();
export function sriLankanPhone(value) { return value.startsWith('+94') ? value : `+94${value.slice(1)}`; }
