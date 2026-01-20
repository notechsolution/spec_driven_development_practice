import { getDatabase, saveDatabase } from '../db/database.js';

export class ProductModel {
  static async getAll() {
    const db = await getDatabase();
    const result = db.exec('SELECT * FROM products ORDER BY created_at DESC');
    
    if (result.length === 0) return [];
    
    const columns = result[0].columns;
    const values = result[0].values;
    
    return values.map(row => {
      const product = {};
      columns.forEach((col, index) => {
        product[col] = row[index];
      });
      return product;
    });
  }

  static async getById(id) {
    const db = await getDatabase();
    const result = db.exec('SELECT * FROM products WHERE id = ?', [id]);
    
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const row = result[0].values[0];
    
    const product = {};
    columns.forEach((col, index) => {
      product[col] = row[index];
    });
    return product;
  }

  static async getByCategory(category) {
    const db = await getDatabase();
    const result = db.exec(
      'SELECT * FROM products WHERE category = ? ORDER BY created_at DESC',
      [category]
    );
    
    if (result.length === 0) return [];
    
    const columns = result[0].columns;
    const values = result[0].values;
    
    return values.map(row => {
      const product = {};
      columns.forEach((col, index) => {
        product[col] = row[index];
      });
      return product;
    });
  }

  static async create(product) {
    const db = await getDatabase();
    db.run(
      `INSERT INTO products (name, description, price, image_url, category)
       VALUES (?, ?, ?, ?, ?)`,
      [
        product.name,
        product.description,
        product.price,
        product.image_url,
        product.category
      ]
    );
    
    const result = db.exec('SELECT last_insert_rowid() as id');
    const lastId = result[0].values[0][0];
    
    saveDatabase();
    return lastId;
  }

  static async likeProduct(productId, userId) {
    const db = await getDatabase();
    
    try {
      db.run(
        `INSERT INTO likes (product_id, user_id) VALUES (?, ?)`,
        [productId, userId]
      );
      
      db.run(
        `UPDATE products SET likes_count = likes_count + 1 WHERE id = ?`,
        [productId]
      );
      
      saveDatabase();
      return true;
    } catch (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        return false;
      }
      throw error;
    }
  }

  static async unlikeProduct(productId, userId) {
    const db = await getDatabase();
    
    const checkResult = db.exec(
      `SELECT COUNT(*) as count FROM likes WHERE product_id = ? AND user_id = ?`,
      [productId, userId]
    );
    
    if (checkResult.length === 0 || checkResult[0].values[0][0] === 0) {
      return false;
    }
    
    db.run(
      `DELETE FROM likes WHERE product_id = ? AND user_id = ?`,
      [productId, userId]
    );
    
    db.run(
      `UPDATE products SET likes_count = likes_count - 1 WHERE id = ?`,
      [productId]
    );
    
    saveDatabase();
    return true;
  }

  static async getLikedProducts(userId) {
    const db = await getDatabase();
    const result = db.exec(
      `SELECT p.* FROM products p
       INNER JOIN likes l ON p.id = l.product_id
       WHERE l.user_id = ?
       ORDER BY l.created_at DESC`,
      [userId]
    );
    
    if (result.length === 0) return [];
    
    const columns = result[0].columns;
    const values = result[0].values;
    
    return values.map(row => {
      const product = {};
      columns.forEach((col, index) => {
        product[col] = row[index];
      });
      return product;
    });
  }

  static async isLikedByUser(productId, userId) {
    const db = await getDatabase();
    const result = db.exec(
      `SELECT COUNT(*) as count FROM likes WHERE product_id = ? AND user_id = ?`,
      [productId, userId]
    );
    
    if (result.length === 0) return false;
    
    return result[0].values[0][0] > 0;
  }
}
