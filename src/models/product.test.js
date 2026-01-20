import { test, describe } from 'node:test';
import assert from 'node:assert';
import { ProductModel } from './product.js';

describe('ProductModel', () => {
  test('getAll should return all products', async () => {
    const products = await ProductModel.getAll();
    assert.ok(Array.isArray(products));
    assert.ok(products.length > 0);
  });

  test('getById should return a product when given valid id', async () => {
    const product = await ProductModel.getById(1);
    assert.ok(product);
    assert.strictEqual(typeof product.id, 'number');
    assert.strictEqual(typeof product.name, 'string');
    assert.strictEqual(typeof product.price, 'number');
  });

  test('getById should return null when given invalid id', async () => {
    const product = await ProductModel.getById(99999);
    assert.strictEqual(product, null);
  });

  test('getByCategory should return products of the specified category', async () => {
    const products = await ProductModel.getByCategory('电子产品');
    assert.ok(Array.isArray(products));
    products.forEach(product => {
      assert.strictEqual(product.category, '电子产品');
    });
  });
});
