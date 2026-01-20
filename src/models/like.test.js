import { test, describe } from 'node:test';
import assert from 'node:assert';
import { LikeModel } from './like.js';
import { getDatabase } from '../db/database.js';

describe('LikeModel', () => {
  test('like should create a new like', async () => {
    await getDatabase();
    
    const like = await LikeModel.like(1);
    assert.ok(like);
    assert.strictEqual(typeof like.id, 'number');
    assert.strictEqual(like.product_id, 1);
    assert.ok(like.liked_at);
  });

  test('like should return existing like if already liked', async () => {
    await getDatabase();
    
    const like1 = await LikeModel.like(1);
    const like2 = await LikeModel.like(1);
    
    assert.strictEqual(like1.id, like2.id);
  });

  test('unlike should remove a like', async () => {
    await getDatabase();
    
    await LikeModel.like(1);
    const result = await LikeModel.unlike(1);
    assert.strictEqual(result, true);
  });

  test('unlike should return false if like does not exist', async () => {
    await getDatabase();
    
    const result = await LikeModel.unlike(99999);
    assert.strictEqual(result, false);
  });

  test('getAll should return all liked products', async () => {
    await getDatabase();
    
    await LikeModel.like(1);
    await LikeModel.like(2);
    
    const likes = await LikeModel.getAll();
    assert.ok(Array.isArray(likes));
    assert.ok(likes.length >= 2);
  });

  test('getByProductId should return like if product is liked', async () => {
    await getDatabase();
    
    await LikeModel.like(1);
    const like = await LikeModel.getByProductId(1);
    
    assert.ok(like);
    assert.strictEqual(like.product_id, 1);
  });

  test('getByProductId should return null if product is not liked', async () => {
    await getDatabase();
    
    const like = await LikeModel.getByProductId(99999);
    assert.strictEqual(like, null);
  });

  test('isLiked should return true if product is liked', async () => {
    await getDatabase();
    
    await LikeModel.like(1);
    const isLiked = await LikeModel.isLiked(1);
    
    assert.strictEqual(isLiked, true);
  });

  test('isLiked should return false if product is not liked', async () => {
    await getDatabase();
    
    const isLiked = await LikeModel.isLiked(99999);
    assert.strictEqual(isLiked, false);
  });
});
