import { test, describe, before } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../server.js';
import { getDatabase } from '../db/database.js';

describe('Products API', () => {
  before(async () => {
    // 确保数据库已初始化
    await getDatabase();
  });

  test('GET /api/products should return all products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(Array.isArray(response.body.data));
    assert.ok(response.body.data.length > 0);
  });

  test('GET /api/products/:id should return a single product', async () => {
    const response = await request(app)
      .get('/api/products/1')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(response.body.data);
    assert.strictEqual(response.body.data.id, 1);
  });

  test('GET /api/products/:id should return 404 for non-existent product', async () => {
    const response = await request(app)
      .get('/api/products/99999')
      .expect('Content-Type', /json/)
      .expect(404);

    assert.strictEqual(response.body.success, false);
    assert.ok(response.body.error);
  });

  test('GET /api/products/category/:category should return products by category', async () => {
    const category = encodeURIComponent('电子产品');
    const response = await request(app)
      .get(`/api/products/category/${category}`)
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(Array.isArray(response.body.data));
    response.body.data.forEach(product => {
      assert.strictEqual(product.category, '电子产品');
    });
  });
});
