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
}
