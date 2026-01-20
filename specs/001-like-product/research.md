# Research: Product Like Feature

**Feature**: 001-like-product
**Date**: 2026-01-06
**Purpose**: Research best practices and technical decisions for implementing product like functionality

## Research Topics

### 1. Database Schema Design for Likes

**Decision**: Create a separate `likes` table with foreign key relationship to `products` table

**Rationale**:
- Normalized design prevents data redundancy
- Easy to query for liked products
- Supports future features like like counts, timestamps
- Allows for efficient indexing on product_id and user_id (when user auth is added)

**Schema**:
```sql
CREATE TABLE likes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  liked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

**Alternatives Considered**:
1. Add `liked` boolean column to products table - Rejected because it would only support a single user
2. Use JSON array in products table - Rejected because it violates normalization and makes querying difficult

**Indexes**:
```sql
CREATE INDEX idx_likes_product_id ON likes(product_id);
CREATE INDEX idx_likes_liked_at ON likes(liked_at);
```

### 2. API Design Patterns for Like/Unlike Operations

**Decision**: Use RESTful API with idempotent operations

**Rationale**:
- RESTful patterns are consistent with existing API design
- Idempotent operations prevent duplicate likes
- Clear separation between like and unlike actions
- Easy to test and maintain

**API Endpoints**:
- `POST /api/products/:id/like` - Like a product (returns 201 if created, 200 if already liked)
- `DELETE /api/products/:id/like` - Unlike a product (returns 204)
- `GET /api/likes` - Get all liked products (returns 200 with array)

**Alternatives Considered**:
1. Use PATCH with toggle action - Rejected because it's less explicit and harder to test
2. Use GraphQL mutations - Rejected because existing API uses REST

### 3. Frontend Like Button Implementation

**Decision**: Use optimistic UI updates with server-side validation

**Rationale**:
- Provides immediate visual feedback (<100ms as per NFR-008)
- Improves perceived performance
- Server-side validation ensures data integrity
- Easy to handle errors with rollback

**Implementation Approach**:
- Update UI state immediately on click
- Send API request asynchronously
- On success: keep UI state
- On error: rollback UI state and show error message
- Use CSS animations for visual feedback

**Accessibility Considerations**:
- Use `<button>` element for like button (not div)
- Include `aria-label` for screen readers
- Support keyboard navigation (Enter/Space to toggle)
- Update `aria-pressed` attribute based on like status

### 4. Liked Products Page Design

**Decision**: Create a dedicated route `/liked` that displays all liked products

**Rationale**:
- Clear separation between all products and liked products
- Easy to bookmark and share
- Consistent with existing product list design
- Supports empty state with friendly message

**Implementation Approach**:
- Fetch liked products from `/api/likes` endpoint
- Reuse existing product card component
- Add "No liked products" empty state
- Sort by most recently liked

### 5. Performance Optimization Strategies

**Decision**: Implement database indexing and query optimization

**Rationale**:
- Ensures API response times <200ms (NFR-001)
- Supports scale of 10,000 likes per product (SC-006)
- Minimizes database query time

**Optimization Techniques**:
1. Index on `product_id` for fast like/unlike lookups
2. Index on `liked_at` for sorting liked products
3. Use prepared statements to prevent SQL injection
4. Implement connection pooling for database
5. Cache frequently accessed liked products (future enhancement)

### 6. Error Handling and User Feedback

**Decision**: Implement comprehensive error handling with user-friendly messages

**Rationale**:
- NFR-005 requires user-friendly and actionable error messages
- Improves user experience
- Helps users understand what went wrong

**Error Scenarios**:
1. Product not found - Show "Product not found" message
2. Network error - Show "Connection error, please try again"
3. Server error - Show "Something went wrong, please try again later"
4. Validation error - Show specific validation message

**Feedback Mechanisms**:
- Toast notifications for success/error
- Loading indicators during API calls
- Visual feedback on like button (color change, animation)
- Error messages with actionable next steps

### 7. Testing Strategy

**Decision**: Follow TDD with comprehensive test coverage

**Rationale**:
- Constitution requires 80% test coverage (NFR-003)
- TDD ensures code quality
- Tests serve as documentation

**Test Coverage**:
1. Unit tests for like model (CRUD operations)
2. Unit tests for like API endpoints
3. Integration tests for like/unlike flow
4. Frontend tests for like button interaction
5. E2E tests for complete user journey

**Test Framework**:
- Node.js built-in test framework (consistent with existing tests)
- supertest for API testing
- Manual testing for frontend interactions

### 8. Accessibility Compliance

**Decision**: Follow WCAG 2.1 AA standards (NFR-007)

**Rationale**:
- Ensures usability for all users
- Legal compliance in many jurisdictions
- Improves overall user experience

**Accessibility Features**:
1. Keyboard navigation for all like buttons
2. Screen reader announcements for like/unlike actions
3. Sufficient color contrast for like button states
4. Focus indicators for keyboard users
5. ARIA labels and roles for interactive elements

## Summary

All research topics have been resolved with clear decisions and rationales. The technical approach aligns with:
- Existing project architecture (Express + SQLite)
- Constitutional requirements (code quality, testing, UX, performance)
- Feature specification requirements (functional and non-functional)
- Best practices for web application development

**No outstanding clarifications needed.** Ready to proceed to Phase 1: Design & Contracts.
