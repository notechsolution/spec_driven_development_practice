# Quickstart Guide: Product Like Feature

**Feature**: 001-like-product
**Date**: 2026-01-06

## Overview

This guide provides a quick reference for implementing the product like feature. It includes code snippets, patterns, and best practices to accelerate development.

## Architecture Overview

```
Frontend (Browser)
    ↓ HTTP/JSON
Backend (Express)
    ↓ SQL
Database (SQLite)
```

## Database Setup

### 1. Create Likes Table

```javascript
// src/db/init.js (add to existing init script)

export function createLikesTable(db) {
  const sql = `
    CREATE TABLE IF NOT EXISTS likes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      liked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `;
  db.run(sql);

  // Create indexes
  db.run('CREATE INDEX IF NOT EXISTS idx_likes_product_id ON likes(product_id)');
  db.run('CREATE INDEX IF NOT EXISTS idx_likes_liked_at ON likes(liked_at)');
}
```

### 2. Initialize Database

```bash
# Run database initialization
npm run init-db
```

## Backend Implementation

### 1. Create Like Model

```javascript
// src/models/like.js

import { getDatabase } from '../db/database.js';

export class LikeModel {
  static like(productId) {
    const db = getDatabase();
    const stmt = db.prepare('INSERT INTO likes (product_id) VALUES (?)');
    const result = stmt.run(productId);
    return this.getById(result.lastInsertRowid);
  }

  static unlike(productId) {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM likes WHERE product_id = ?');
    stmt.run(productId);
  }

  static getById(id) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM likes WHERE id = ?');
    return stmt.get(id);
  }

  static getByProductId(productId) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM likes WHERE product_id = ?');
    return stmt.get(productId);
  }

  static getAll() {
    const db = getDatabase();
    const stmt = db.prepare(`
      SELECT p.*, l.liked_at
      FROM products p
      INNER JOIN likes l ON p.id = l.product_id
      ORDER BY l.liked_at DESC
    `);
    return stmt.all();
  }

  static isLiked(productId) {
    const db = getDatabase();
    const stmt = db.prepare('SELECT COUNT(*) as count FROM likes WHERE product_id = ?');
    const result = stmt.get(productId);
    return result.count > 0;
  }
}
```

### 2. Create Like Routes

```javascript
// src/routes/likes.js

import express from 'express';
import { LikeModel } from '../models/like.js';
import { ProductModel } from '../models/product.js';

const router = express.Router();

// Like a product
router.post('/products/:id/like', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    // Check if product exists
    const product = ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if already liked
    const existingLike = LikeModel.getByProductId(productId);
    if (existingLike) {
      return res.status(200).json(existingLike);
    }

    // Create like
    const like = LikeModel.like(productId);
    res.status(201).json(like);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Unlike a product
router.delete('/products/:id/like', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    // Check if product exists
    const product = ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Unlike (idempotent - success even if not liked)
    LikeModel.unlike(productId);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all liked products
router.get('/likes', async (req, res) => {
  try {
    const likedProducts = LikeModel.getAll();
    res.json(likedProducts);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Check like status
router.get('/products/:id/like/status', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    // Check if product exists
    const product = ProductModel.getById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const isLiked = LikeModel.isLiked(productId);
    const like = isLiked ? LikeModel.getByProductId(productId) : null;

    res.json({
      liked: isLiked,
      liked_at: like ? like.liked_at : null
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
```

### 3. Register Routes

```javascript
// src/server.js (update existing)

import likeRoutes from './routes/likes.js';

// Add like routes
app.use('/api', likeRoutes);
```

## Frontend Implementation

### 1. Like Button Component

```javascript
// public/app.js (add to existing)

async function toggleLike(productId) {
  const likeButton = document.querySelector(`[data-product-id="${productId}"] .like-button`);
  const isLiked = likeButton.classList.contains('liked');

  try {
    // Optimistic UI update
    likeButton.classList.toggle('liked');
    updateLikeIcon(likeButton, !isLiked);

    if (isLiked) {
      // Unlike
      await fetch(`/api/products/${productId}/like`, {
        method: 'DELETE'
      });
    } else {
      // Like
      await fetch(`/api/products/${productId}/like`, {
        method: 'POST'
      });
    }
  } catch (error) {
    // Rollback on error
    likeButton.classList.toggle('liked');
    updateLikeIcon(likeButton, isLiked);
    showError('Failed to update like status');
  }
}

function updateLikeIcon(button, isLiked) {
  const icon = button.querySelector('.icon');
  icon.textContent = isLiked ? '❤️' : '🤍';
  button.setAttribute('aria-pressed', isLiked);
}

function showError(message) {
  // Show toast notification
  const toast = document.createElement('div');
  toast.className = 'toast error';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}
```

### 2. Load Like Status

```javascript
// public/app.js (add to existing)

async function loadLikeStatus(productId) {
  try {
    const response = await fetch(`/api/products/${productId}/like/status`);
    const data = await response.json();
    return data.liked;
  } catch (error) {
    console.error('Failed to load like status:', error);
    return false;
  }
}

// Update product card with like status
async function updateProductLikeStatus(productId) {
  const isLiked = await loadLikeStatus(productId);
  const likeButton = document.querySelector(`[data-product-id="${productId}"] .like-button`);
  if (likeButton) {
    if (isLiked) {
      likeButton.classList.add('liked');
    }
    updateLikeIcon(likeButton, isLiked);
  }
}
```

### 3. Liked Products Page

```html
<!-- public/liked.html (new file) -->
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>我的点赞</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <div class="container">
    <header>
      <h1>我的点赞</h1>
      <p class="subtitle">浏览您点赞的产品</p>
      <a href="/" class="back-link">← 返回产品列表</a>
    </header>

    <main>
      <div id="liked-products-container" class="products-grid">
        <p class="loading">加载中...</p>
      </div>
    </main>
  </div>

  <script src="/liked.js"></script>
</body>
</html>
```

```javascript
// public/liked.js (new file)

async function loadLikedProducts() {
  try {
    const response = await fetch('/api/likes');
    const products = await response.json();
    renderLikedProducts(products);
  } catch (error) {
    console.error('Failed to load liked products:', error);
    showError('加载点赞产品失败');
  }
}

function renderLikedProducts(products) {
  const container = document.getElementById('liked-products-container');

  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>您还没有点赞任何产品</p>
        <a href="/" class="btn">浏览产品</a>
      </div>
    `;
    return;
  }

  container.innerHTML = products.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <img src="${product.image_url}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">¥${product.price.toFixed(2)}</p>
        <button class="like-button liked" aria-label="取消点赞" aria-pressed="true">
          <span class="icon">❤️</span>
        </button>
      </div>
    </div>
  `).join('');

  // Add event listeners to like buttons
  document.querySelectorAll('.like-button').forEach(button => {
    button.addEventListener('click', () => {
      const productId = parseInt(button.closest('.product-card').dataset.productId);
      toggleLike(productId);
    });
  });
}

// Load liked products on page load
loadLikedProducts();
```

## Testing

### 1. Unit Tests for Like Model

```javascript
// src/models/like.test.js

import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert';
import { LikeModel } from './like.js';
import { getDatabase } from '../db/database.js';

describe('LikeModel', () => {
  let db;

  beforeEach(() => {
    db = getDatabase();
    db.exec('DELETE FROM likes');
  });

  afterEach(() => {
    db.exec('DELETE FROM likes');
  });

  it('should like a product', () => {
    const like = LikeModel.like(1);
    assert.ok(like.id);
    assert.strictEqual(like.product_id, 1);
    assert.ok(like.liked_at);
  });

  it('should unlike a product', () => {
    LikeModel.like(1);
    LikeModel.unlike(1);
    const result = LikeModel.getByProductId(1);
    assert.strictEqual(result, undefined);
  });

  it('should check if product is liked', () => {
    assert.strictEqual(LikeModel.isLiked(1), false);
    LikeModel.like(1);
    assert.strictEqual(LikeModel.isLiked(1), true);
  });

  it('should get all liked products', () => {
    LikeModel.like(1);
    LikeModel.like(2);
    const liked = LikeModel.getAll();
    assert.strictEqual(liked.length, 2);
  });
});
```

### 2. API Tests

```javascript
// src/routes/likes.test.js

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import app from '../server.js';

describe('Likes API', () => {
  it('should like a product', async () => {
    const response = await request(app)
      .post('/api/products/1/like')
      .expect(201);
    assert.ok(response.body.id);
    assert.strictEqual(response.body.product_id, 1);
  });

  it('should unlike a product', async () => {
    await request(app).post('/api/products/1/like');
    await request(app)
      .delete('/api/products/1/like')
      .expect(204);
  });

  it('should get all liked products', async () => {
    await request(app).post('/api/products/1/like');
    await request(app).post('/api/products/2/like');
    const response = await request(app)
      .get('/api/likes')
      .expect(200);
    assert.strictEqual(response.body.length, 2);
  });
});
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test file
node --test src/models/like.test.js
node --test src/routes/likes.test.js
```

## Development Workflow

1. **Start Development Server**
   ```bash
   npm run dev
   ```

2. **Open Browser**
   ```
   http://localhost:3000
   ```

3. **Test Like Feature**
   - Click like button on any product
   - Verify button state changes
   - Refresh page and verify like status persists
   - Click like button again to unlike
   - Visit /liked.html to see all liked products

## Common Patterns

### Error Handling Pattern

```javascript
try {
  // API call
} catch (error) {
  console.error('Operation failed:', error);
  showError('操作失败，请重试');
}
```

### Optimistic UI Pattern

```javascript
// Update UI immediately
updateUI();

try {
  // Make API call
  await apiCall();
} catch (error) {
  // Rollback UI on error
  rollbackUI();
}
```

### Loading State Pattern

```javascript
function showLoading() {
  container.innerHTML = '<p class="loading">加载中...</p>';
}

function hideLoading() {
  container.innerHTML = '';
}
```

## Performance Tips

1. Use database indexes for fast queries
2. Implement client-side caching for like status
3. Use optimistic UI updates for instant feedback
4. Debounce rapid like/unlike clicks
5. Lazy load liked products list

## Accessibility Checklist

- [ ] Like buttons use `<button>` element
- [ ] Include `aria-label` for screen readers
- [ ] Update `aria-pressed` attribute
- [ ] Support keyboard navigation (Enter/Space)
- [ ] Provide visual feedback for all actions
- [ ] Ensure sufficient color contrast

## Next Steps

1. Implement the code following the patterns above
2. Write tests for all components
3. Run tests and ensure 80% coverage
4. Test manually in browser
5. Verify performance requirements (<200ms API, <100ms feedback)
6. Check accessibility compliance (WCAG 2.1 AA)

## Troubleshooting

### Like status not persisting
- Check database initialization
- Verify foreign key constraints
- Check browser console for errors

### API returns 404
- Verify product exists in database
- Check route registration in server.js
- Verify URL path is correct

### Tests failing
- Ensure database is initialized before tests
- Check test environment variables
- Verify test data setup

## Resources

- [OpenAPI Specification](./contracts/openapi.yaml)
- [Data Model](./data-model.md)
- [Research Document](./research.md)
- [Feature Specification](./spec.md)
