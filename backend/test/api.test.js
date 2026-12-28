import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const testDatabaseUrl = process.env.MONGODB_TEST_URL;

if (!testDatabaseUrl) {
  test('API integration tests require MONGODB_TEST_URL and are skipped', { skip: true }, () => {});
} else {
  process.env.MONGODB_URL = testDatabaseUrl;
  process.env.JWT_SECRET ||= 'test-only-jwt-secret-change-me';
  process.env.DATA_ENCRYPTION_KEY ||= 'test-only-encryption-key-change-me';
  process.env.CLIENT_URL ||= 'http://test.local';

  const { default: app } = await import('../src/app.js');
  const { default: Owner } = await import('../src/models/Owner.js');
  const { default: Product } = await import('../src/models/Product.js');
  const { default: Order } = await import('../src/models/Order.js');

  let server;
  let baseUrl;
  let product;
  let ownerCookie;

  before(async () => {
    await mongoose.connect(testDatabaseUrl);
    await Promise.all([Owner.deleteMany({}), Product.deleteMany({}), Order.deleteMany({})]);
    await Owner.create({ username: 'test-owner', passwordHash: await bcrypt.hash('test-password-123', 4), role: 'owner' });
    product = await Product.create({ name: 'Test Coffee', description: 'Test item', category: 'Coffee', price: 850, isAvailable: true });
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await Promise.all([Owner.deleteMany({}), Product.deleteMany({}), Order.deleteMany({})]);
    await mongoose.disconnect();
    await new Promise(resolve => server.close(resolve));
  });

  test('owner login returns a session cookie', async () => {
    const response = await fetch(`${baseUrl}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'http://test.local' }, body: JSON.stringify({ username: 'test-owner', password: 'test-password-123' }) });
    assert.equal(response.status, 200);
    ownerCookie = response.headers.getSetCookie()[0].split(';')[0];
    assert.match(ownerCookie, /^owner_token=/);
  });

  test('public products endpoint returns available products', async () => {
    const response = await fetch(`${baseUrl}/api/products`);
    assert.equal(response.status, 200);
    const products = await response.json();
    assert.equal(products.length, 1);
    assert.equal(products[0].price, 850);
  });

  test('order endpoint snapshots the database price and calculates the total', async () => {
    const response = await fetch(`${baseUrl}/api/orders`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'http://test.local' }, body: JSON.stringify({ customerName: 'Test Customer', nic: '123456789V', whatsappNumber: '0770460652', fulfilment: 'pickup', preferredDate: new Date(Date.now() + 86400000).toISOString(), items: [{ productId: String(product._id), quantity: 2 }] }) });
    assert.equal(response.status, 201);
    const data = await response.json();
    const order = await Order.findById(data.id).lean();
    assert.equal(order.items[0].price, 850);
    assert.equal(order.items[0].name, 'Test Coffee');
    assert.equal(order.total, 1700);
  });

  test('owner-only product endpoint requires the session cookie', async () => {
    const withoutSession = await fetch(`${baseUrl}/api/products/all`);
    assert.equal(withoutSession.status, 401);
    const withSession = await fetch(`${baseUrl}/api/products/all`, { headers: { Cookie: ownerCookie } });
    assert.equal(withSession.status, 200);
  });
}
