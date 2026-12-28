import crypto from 'node:crypto';
const key = () => { const raw = process.env.DATA_ENCRYPTION_KEY; if (!raw) throw new Error('DATA_ENCRYPTION_KEY is missing'); return crypto.createHash('sha256').update(raw).digest(); };
export function encrypt(value) { const iv = crypto.randomBytes(12); const cipher = crypto.createCipheriv('aes-256-gcm', key(), iv); const encrypted = Buffer.concat([cipher.update(String(value), 'utf8'), cipher.final()]); return `${iv.toString('base64')}.${cipher.getAuthTag().toString('base64')}.${encrypted.toString('base64')}`; }
export function decrypt(value) { const [iv, tag, encrypted] = String(value).split('.').map(part => Buffer.from(part, 'base64')); const decipher = crypto.createDecipheriv('aes-256-gcm', key(), iv); decipher.setAuthTag(tag); return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8'); }
export function maskNic(value) { const plain = decrypt(value); return `${plain.slice(0, 2)}••••${plain.slice(-2)}`; }
