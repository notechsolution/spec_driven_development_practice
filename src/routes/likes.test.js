import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../server.js';
import { getDatabase } from '../db/database.js';
import { LikeModel } from '../models/like.js';

describe('Likes API', () => {
  before(async () => {
    await getDatabase();
  });

  after(async () => {
    await LikeModel.unlike(1);
    await LikeModel.unlike(2);
    await LikeModel.unlike(3);
  });

  test('POST /api/products/:id/like should like a product', async () => {
    const response = await request(app)
      .post('/api/products/1/like')
      .expect('Content-Type', /json/)
      .expect(201);

    assert.strictEqual(response.body.success, true);
    assert.ok(response.body.data);
    assert.strictEqual(response.body.data.product_id, 1);
  });

  test('POST /api/products/:id/like should return existing like if already liked', async () => {
    const response1 = await request(app)
      .post('/api/products/2/like')
      .expect('Content-Type', /json/)
      .expect(201);

    const response2 = await request(app)
      .post('/api/products/2/like')
      .expect('Content-Type', /json/)
      .expect(201);

    assert.strictEqual(response1.body.data.id, response2.body.data.id);
  });

  test('POST /api/products/:id/like should return 404 for non-existent product', async () => {
    const response = await request(app)
      .post('/api/products/99999/like')
      .expect('Content-Type', /json/)
      .expect(404);

    assert.strictEqual(response.body.success, false);
    assert.ok(response.body.error);
  });

  test('POST /api/products/:id/like should return 400 for invalid product ID', async () => {
    const response = await request(app)
      .post('/api/products/invalid/like')
      .expect('Content-Type', /json/)
      .expect(400);

    assert.strictEqual(response.body.success, false);
    assert.strictEqual(response.body.error, 'Invalid product ID');
  });

  test('DELETE /api/products/:id/like should unlike a product', async () => {
    await request(app).post('/api/products/3/like');

    const response = await request(app)
      .delete('/api/products/3/like')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.strictEqual(response.body.data, true);
  });

  test('DELETE /api/products/:id/like should return 404 if product not liked', async () => {
    const response = await request(app)
      .delete('/api/products/99999/like')
      .expect('Content-Type', /json/)
      .expect(404);

    assert.strictEqual(response.body.success, false);
    assert.ok(response.body.error);
  });

  test('DELETE /api/products/:id/like should return 400 for invalid product ID', async () => {
    const response = await request(app)
      .delete('/api/products/invalid/like')
      .expect('Content-Type', /json/)
      .expect(400);

    assert.strictEqual(response.body.success, false);
    assert.strictEqual(response.body.error, 'Invalid product ID');
  });

  test('GET /api/likes should return all liked products', async () => {
    await request(app).post('/api/products/1/like');
    await request(app).post('/api/products/2/like');

    const response = await request(app)
      .get('/api/likes')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(Array.isArray(response.body.data));
    assert.ok(response.body.data.length >= 2);
  });

  test('GET /api/likes should return empty array if no likes', async () => {
    await LikeModel.unlike(1);
    await LikeModel.unlike(2);

    const response = await request(app)
      .get('/api/likes')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(Array.isArray(response.body.data));
    assert.strictEqual(response.body.data.length, 0);
  });

  test('GET /api/products/:id/like should return like status', async () => {
    await request(app).post('/api/products/1/like');

    const response = await request(app)
      .get('/api/products/1/like')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.strictEqual(response.body.success, true);
    assert.ok(response.body.data);
    assert.strictEqual(response.body.data.product_id, 1);
  });

  test('GET /api/products/:id/like should return 404 if product not liked', async () => {
    const response = await request(app)
      .get('/api/products/99999/like')
      .expect('Content-Type', /json/)
      .expect(404);

    assert.strictEqual(response.body.success, false);
    assert.ok(response.body.error);
  });

  test('GET /api/products/:id/like should return 400 for invalid product ID', async () => {
    const response = await request(app)
      .get('/api/products/invalid/like')
      .expect('Content-Type', /json/)
      .expect(400);

    assert.strictEqual(response.body.success, false);
    assert.strictEqual(response.body.error, 'Invalid product ID');
  });
});
