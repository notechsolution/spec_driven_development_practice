import { getDatabase, saveDatabase } from '../db/database.js';

export class LikeModel {
  static async like(productId) {
    const db = await getDatabase();
    
    try {
      db.run('INSERT INTO likes (product_id) VALUES (?)', [productId]);
      saveDatabase();
      
      return this.getByProductId(productId);
    } catch (error) {
      if (error.message.includes('UNIQUE constraint')) {
        return this.getByProductId(productId);
      }
      throw error;
    }
  }

  static async unlike(productId) {
    const db = await getDatabase();
    const result = db.exec('SELECT COUNT(*) as count FROM likes WHERE product_id = ?', [productId]);
    const count = result.length > 0 && result[0].values.length > 0 ? result[0].values[0][0] : 0;
    
    db.run('DELETE FROM likes WHERE product_id = ?', [productId]);
    saveDatabase();
    
    return count > 0;
  }

  static async getById(id) {
    const db = await getDatabase();
    const result = db.exec('SELECT * FROM likes WHERE id = ?', [id]);
    
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const row = result[0].values[0];
    
    const like = {};
    columns.forEach((col, index) => {
      like[col] = row[index];
    });
    return like;
  }

  static async getByProductId(productId) {
    const db = await getDatabase();
    const result = db.exec('SELECT * FROM likes WHERE product_id = ?', [productId]);
    
    if (result.length === 0 || result[0].values.length === 0) return null;
    
    const columns = result[0].columns;
    const row = result[0].values[0];
    
    const like = {};
    columns.forEach((col, index) => {
      like[col] = row[index];
    });
    return like;
  }

  static async getAll() {
    const db = await getDatabase();
    const result = db.exec(`
      SELECT p.*, l.liked_at
      FROM products p
      INNER JOIN likes l ON p.id = l.product_id
      ORDER BY l.liked_at DESC
    `);
    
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

  static async isLiked(productId) {
    const db = await getDatabase();
    const result = db.exec('SELECT COUNT(*) as count FROM likes WHERE product_id = ?', [productId]);
    
    if (result.length === 0 || result[0].values.length === 0) return false;
    
    const count = result[0].values[0][0];
    return count > 0;
  }

  static async getLikeStatus(productId) {
    const isLiked = await this.isLiked(productId);
    const like = isLiked ? await this.getByProductId(productId) : null;
    
    return {
      liked: isLiked,
      likedAt: like ? like.liked_at : null
    };
  }

  static async deleteAll() {
    const db = await getDatabase();
    db.run('DELETE FROM likes');
    saveDatabase();
  }
}
