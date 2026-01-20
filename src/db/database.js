import initSqlJs from 'sql.js';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, '../../products-spec.db');

let SQL;
let db;

// 初始化数据库
async function initDatabase() {
  if (!SQL) {
    SQL = await initSqlJs();
  }

  if (existsSync(dbPath)) {
    // 如果数据库文件存在，加载它
    const buffer = readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    // 创建新数据库
    db = new SQL.Database();
  }

  return db;
}

// 保存数据库到文件
function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    writeFileSync(dbPath, buffer);
  }
}

// 获取数据库实例
async function getDatabase() {
  if (!db) {
    await initDatabase();
  }
  return db;
}

export { getDatabase, saveDatabase };
