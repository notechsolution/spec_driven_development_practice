import { getDatabase, saveDatabase } from './database.js';

async function initializeDatabase() {
  const db = await getDatabase();

  // 创建产品表
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      image_url TEXT,
      category TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 创建点赞表
  db.run(`
    CREATE TABLE IF NOT EXISTS likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      liked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `);

  // 为点赞表创建索引
  db.run('CREATE INDEX IF NOT EXISTS idx_likes_product_id ON likes(product_id)');
  db.run('CREATE INDEX IF NOT EXISTS idx_likes_liked_at ON likes(liked_at)');

  // 检查是否已有数据
  const result = db.exec('SELECT COUNT(*) as count FROM products');
  const count = result[0]?.values[0]?.[0] || 0;

  if (count === 0) {
    // 插入初始数据
    const products = [
      {
        name: 'MacBook Pro',
        description: '强大的笔记本电脑，适合专业人士使用',
        price: 12999,
        image_url: 'https://placehold.co/300x200?text=MacBook+Pro',
        category: '电子产品'
      },
      {
        name: 'iPhone 15 Pro',
        description: '最新款智能手机，拥有出色的摄像功能',
        price: 7999,
        image_url: 'https://placehold.co/300x200?text=iPhone+15+Pro',
        category: '电子产品'
      },
      {
        name: 'AirPods Pro',
        description: '降噪无线耳机，音质出众',
        price: 1999,
        image_url: 'https://placehold.co/300x200?text=AirPods+Pro',
        category: '电子产品'
      },
      {
        name: 'iPad Air',
        description: '轻薄平板电脑，适合阅读和创作',
        price: 4799,
        image_url: 'https://placehold.co/300x200?text=iPad+Air',
        category: '电子产品'
      },
      {
        name: 'Apple Watch',
        description: '智能手表，健康监测好帮手',
        price: 2999,
        image_url: 'https://placehold.co/300x200?text=Apple+Watch',
        category: '电子产品'
      }
    ];

    const stmt = db.prepare(`
      INSERT INTO products (name, description, price, image_url, category)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const product of products) {
      stmt.run([
        product.name,
        product.description,
        product.price,
        product.image_url,
        product.category
      ]);
    }

    stmt.free();
    console.log('数据库初始化成功！已插入示例产品数据。');
  } else {
    console.log('数据已存在，跳过初始化。');
  }

  // 保存数据库到文件
  saveDatabase();
  process.exit(0);
}

initializeDatabase().catch(err => {
  console.error('数据库初始化失败:', err);
  process.exit(1);
});
