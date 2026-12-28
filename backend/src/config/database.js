import mongoose from 'mongoose';
import dns from 'node:dns';
export async function connectDatabase() {
  if (!process.env.MONGODB_URL) throw new Error('MONGODB_URL is missing from backend/.env');
  if (process.env.NODE_ENV !== 'production') {
    const servers = (process.env.DNS_SERVERS || '1.1.1.1,8.8.8.8').split(',').map(value => value.trim()).filter(Boolean);
    try { dns.setServers(servers); } catch { /* keep the system resolver if custom DNS is unavailable */ }
  }
  await mongoose.connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB connected');
}
