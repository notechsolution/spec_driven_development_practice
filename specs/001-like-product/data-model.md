# Data Model: Product Like Feature

**Feature**: 001-like-product
**Date**: 2026-01-06
**Database**: SQLite (via sql.js)

## Entity Relationships

```
Products (existing)
    ↓ 1:N
Likes (new)
```

## Entities

### 1. Product (Existing)

**Description**: Represents a product that can be liked

**Fields**:
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique product identifier |
| name | TEXT | NOT NULL | Product name |
| description | TEXT | NOT NULL | Product description |
| price | REAL | NOT NULL | Product price |
| category | TEXT | NOT NULL | Product category |
| image_url | TEXT | | Product image URL |

**Validation Rules**:
- id must be positive integer
- name cannot be empty
- price must be non-negative
- category must be one of: "electronics", "clothing", "books", "home"

### 2. Like (New)

**Description**: Represents a user's like action on a product

**Fields**:
| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | Unique like identifier |
| product_id | INTEGER | NOT NULL, FOREIGN KEY | Reference to product being liked |
| liked_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Timestamp when like was created |

**Validation Rules**:
- product_id must reference an existing product
- liked_at must be a valid datetime
- Duplicate likes for same product should be prevented

**Indexes**:
```sql
CREATE INDEX idx_likes_product_id ON likes(product_id);
CREATE INDEX idx_likes_liked_at ON likes(liked_at);
```

## Database Schema

### Complete Schema (including existing products table)

```sql
-- Products table (existing)
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price REAL NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT
);

-- Likes table (new)
CREATE TABLE likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  liked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Indexes for likes table
CREATE INDEX idx_likes_product_id ON likes(product_id);
CREATE INDEX idx_likes_liked_at ON likes(liked_at);
```

## State Transitions

### Like State Machine

```
[Not Liked] --(like)--> [Liked]
    ^                     |
    |                     |(unlike)
    +---------------------+
```

**Transitions**:
1. **Like Action**: User clicks like button on product
   - Pre-condition: Product is not liked
   - Action: Create like record in database
   - Post-condition: Product is liked

2. **Unlike Action**: User clicks unlike button on product
   - Pre-condition: Product is liked
   - Action: Delete like record from database
   - Post-condition: Product is not liked

3. **Toggle Action**: User clicks like/unlike button
   - If not liked → Like
   - If liked → Unlike

## Data Access Patterns

### 1. Like a Product

**Operation**: Insert like record
**SQL**:
```sql
INSERT INTO likes (product_id) VALUES (?);
```

**Error Handling**:
- Foreign key violation if product_id doesn't exist
- Unique constraint violation if already liked (optional)

### 2. Unlike a Product

**Operation**: Delete like record
**SQL**:
```sql
DELETE FROM likes WHERE product_id = ?;
```

**Error Handling**:
- No rows affected if product wasn't liked (return success)

### 3. Check if Product is Liked

**Operation**: Query like record
**SQL**:
```sql
SELECT id FROM likes WHERE product_id = ?;
```

**Return**: Like record if exists, null otherwise

### 4. Get All Liked Products

**Operation**: Join likes and products tables
**SQL**:
```sql
SELECT p.*, l.liked_at
FROM products p
INNER JOIN likes l ON p.id = l.product_id
ORDER BY l.liked_at DESC;
```

**Return**: Array of products with like timestamps

### 5. Get Like Count for Product

**Operation**: Count likes
**SQL**:
```sql
SELECT COUNT(*) as like_count FROM likes WHERE product_id = ?;
```

**Return**: Number of likes for product

## Validation Rules Summary

### Product Validation
- Product ID must be valid (exists in products table)
- Product must be active (not deleted)

### Like Validation
- Cannot like same product twice (enforced at application level)
- Cannot like non-existent product (enforced by foreign key)
- Like timestamp is automatically set by database

### Performance Considerations
- Index on product_id ensures fast lookups
- Index on liked_at enables efficient sorting
- Foreign key with CASCADE delete ensures referential integrity
- Use prepared statements to prevent SQL injection

## Migration Strategy

### Initial Setup
```sql
-- Create likes table
CREATE TABLE IF NOT EXISTS likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  liked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_likes_product_id ON likes(product_id);
CREATE INDEX IF NOT EXISTS idx_likes_liked_at ON likes(liked_at);
```

### Data Seeding (Optional)
No initial data seeding required. Likes table starts empty.

## Future Extensions

### Potential Enhancements
1. **User-specific likes**: Add user_id field when authentication is implemented
2. **Like categories**: Add category field for organizing likes
3. **Like notes**: Add notes field for user annotations
4. **Like sharing**: Add sharing functionality for liked products
5. **Like analytics**: Track like trends and popular products

### Schema Changes for User Authentication
```sql
ALTER TABLE likes ADD COLUMN user_id INTEGER NOT NULL;
CREATE UNIQUE INDEX idx_likes_user_product ON likes(user_id, product_id);
```

## Summary

The data model is designed to:
- Support all functional requirements (like, unlike, view liked products)
- Meet performance requirements (indexed queries)
- Ensure data integrity (foreign keys, constraints)
- Be extensible for future features (user authentication, analytics)
- Follow SQLite best practices (normalized design, appropriate indexes)
