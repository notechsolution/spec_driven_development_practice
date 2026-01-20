# Tasks: Product Like Feature

**Input**: Design documents from `/specs/001-like-product/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/openapi.yaml

**Tests**: Tests are included as the specification requires TDD approach with 80% coverage (NFR-003)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Backend**: `backend/src/`, `backend/tests/`
- **Frontend**: `frontend/src/`, `frontend/tests/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create branch `001-like-product` from main
- [ ] T002 [P] Configure ESLint for backend code quality (Constitution: Code Quality)
- [ ] T003 [P] Configure Prettier for code formatting (Constitution: Code Quality)
- [ ] T004 [P] Setup Node.js built-in test framework for backend (Constitution: Testing Standards)
- [ ] T005 [P] Configure test coverage reporting with c8 (Constitution: Testing Standards - 80% minimum)
- [ ] T006 [P] Create backend directory structure: backend/src/models/, backend/src/services/, backend/src/api/, backend/tests/unit/, backend/tests/integration/, backend/tests/contract/
- [ ] T007 [P] Create frontend directory structure: frontend/src/components/, frontend/src/pages/, frontend/src/services/, frontend/tests/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T008 Initialize SQLite database with existing products table in backend/src/db/database.js
- [ ] T009 [P] Create database initialization script in backend/src/db/init.js
- [ ] T010 [P] Setup Express server configuration in backend/src/server.js
- [ ] T011 [P] Configure CORS middleware in backend/src/server.js
- [ ] T012 [P] Setup API routing structure in backend/src/api/index.js
- [ ] T013 [P] Configure error handling middleware in backend/src/middleware/errorHandler.js
- [ ] T014 [P] Setup request logging middleware in backend/src/middleware/logger.js
- [ ] T015 Create ProductModel with getById method in backend/src/models/product.js (Constitution: Code Quality)
- [ ] T016 [P] Setup frontend React application structure in frontend/src/main.jsx
- [ ] T017 [P] Setup frontend routing with React Router in frontend/src/App.jsx
- [ ] T018 [P] Create frontend API service base in frontend/src/services/api.js
- [ ] T019 [P] Setup performance monitoring and benchmarking (Constitution: Performance Requirements)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Like a Product (Priority: P1) 🎯 MVP

**Goal**: Allow users to like products by clicking a like button with immediate visual feedback and persistent storage

**Independent Test**: Navigate to product list, click like button on a product, verify button state updates to liked within 100ms, refresh page and verify liked status persists

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation (Constitution: Testing Standards - TDD)**

- [ ] T020 [P] [US1] Contract test for POST /api/products/:id/like in backend/tests/contract/test_like_api.js
- [ ] T021 [P] [US1] Contract test for GET /api/products/:id/like/status in backend/tests/contract/test_like_status_api.js
- [ ] T022 [P] [US1] Integration test for like product flow in backend/tests/integration/test_like_flow.js
- [ ] T023 [P] [US1] Unit tests for LikeModel CRUD operations in backend/tests/unit/test_like_model.js (Constitution: Testing Standards)
- [ ] T024 [P] [US1] Unit tests for like API endpoints in backend/tests/unit/test_like_routes.js (Constitution: Testing Standards)

### Implementation for User Story 1

- [ ] T025 Create likes table schema with indexes in backend/src/db/init.js (Constitution: Performance Requirements - indexed queries)
- [ ] T026 [P] [US1] Create LikeModel with like, unlike, getByProductId, isLiked methods in backend/src/models/like.js (Constitution: Code Quality)
- [ ] T027 [US1] Implement POST /api/products/:id/like endpoint in backend/src/api/likes.js (depends on T026)
- [ ] T028 [US1] Implement GET /api/products/:id/like/status endpoint in backend/src/api/likes.js (depends on T026)
- [ ] T029 [US1] Register like routes in backend/src/api/index.js (depends on T027, T028)
- [ ] T030 [P] [US1] Create LikeButton component in frontend/src/components/LikeButton.jsx (Constitution: Code Quality)
- [ ] T031 [US1] Implement optimistic UI update for like button in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency - immediate feedback <100ms)
- [ ] T032 [US1] Add like status fetching on component mount in frontend/src/components/LikeButton.jsx
- [ ] T033 [US1] Add error handling with user-friendly messages in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency)
- [ ] T034 [US1] Add loading state indicator in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency)
- [ ] T035 [US1] Add accessibility attributes (aria-label, aria-pressed) in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency - WCAG 2.1 AA)
- [ ] T036 [US1] Add visual feedback animation in frontend/src/components/LikeButton.jsx
- [ ] T037 [US1] Integrate LikeButton into product list page in frontend/src/pages/ProductList.jsx
- [ ] T038 [US1] Performance optimization for like/unlike operations (Constitution: Performance Requirements - <200ms API response)
- [ ] T039 [US1] Verify test coverage meets 80% threshold (Constitution: Testing Standards)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - View Liked Products (Priority: P2)

**Goal**: Allow users to view all liked products in a dedicated page sorted by most recently liked

**Independent Test**: Like multiple products, navigate to liked products page, verify all liked products display sorted by most recently liked, verify empty state shows friendly message when no products liked

### Tests for User Story 2 ⚠️

- [ ] T040 [P] [US2] Contract test for GET /api/likes in backend/tests/contract/test_liked_products_api.js
- [ ] T041 [P] [US2] Integration test for liked products flow in backend/tests/integration/test_liked_products_flow.js
- [ ] T042 [P] [US2] Unit tests for LikeModel.getAll method in backend/tests/unit/test_like_model.js (Constitution: Testing Standards)

### Implementation for User Story 2

- [ ] T043 [US2] Implement GET /api/likes endpoint in backend/src/api/likes.js (depends on T026)
- [ ] T044 [US2] Add query optimization for liked products retrieval (Constitution: Performance Requirements - <1s for 100 products)
- [ ] T045 [P] [US2] Create LikedProductsPage component in frontend/src/pages/LikedProductsPage.jsx (Constitution: Code Quality)
- [ ] T046 [US2] Implement lazy loading for liked products list in frontend/src/pages/LikedProductsPage.jsx (Constitution: Performance Requirements)
- [ ] T047 [US2] Add empty state with friendly message in frontend/src/pages/LikedProductsPage.jsx (Constitution: User Experience Consistency)
- [ ] T048 [US2] Add loading state indicator in frontend/src/pages/LikedProductsPage.jsx (Constitution: User Experience Consistency)
- [ ] T049 [US2] Add navigation to product detail on product click in frontend/src/pages/LikedProductsPage.jsx
- [ ] T050 [US2] Add route for liked products page in frontend/src/App.jsx
- [ ] T051 [US2] Add navigation link to liked products page in frontend/src/App.jsx
- [ ] T052 [US2] Add responsive design for liked products page (Constitution: User Experience Consistency - responsive across screen sizes)
- [ ] T053 [US2] Performance optimization for liked products list loading (Constitution: Performance Requirements)
- [ ] T054 [US2] Verify test coverage meets 80% threshold (Constitution: Testing Standards)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Unlike a Product (Priority: P3)

**Goal**: Allow users to unlike products they have previously liked with immediate visual feedback and persistent storage

**Independent Test**: Like a product, click unlike button, verify button state updates to unliked within 100ms, refresh page and verify product no longer appears in liked products list

### Tests for User Story 3 ⚠️

- [ ] T055 [P] [US3] Contract test for DELETE /api/products/:id/like in backend/tests/contract/test_unlike_api.js
- [ ] T056 [P] [US3] Integration test for unlike product flow in backend/tests/integration/test_unlike_flow.js
- [ ] T057 [P] [US3] Unit tests for LikeModel.unlike method in backend/tests/unit/test_like_model.js (Constitution: Testing Standards)

### Implementation for User Story 3

- [ ] T058 [US3] Implement DELETE /api/products/:id/like endpoint in backend/src/api/likes.js (depends on T026)
- [ ] T059 [US3] Update LikeButton component to handle unlike action in frontend/src/components/LikeButton.jsx (depends on T030)
- [ ] T060 [US3] Implement optimistic UI update for unlike action in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency - immediate feedback <100ms)
- [ ] T061 [US3] Add unlike functionality to liked products page in frontend/src/pages/LikedProductsPage.jsx (depends on T045)
- [ ] T062 [US3] Add confirmation dialog for unlike action in frontend/src/components/LikeButton.jsx (optional - for better UX)
- [ ] T063 [US3] Add error handling with user-friendly messages for unlike action in frontend/src/components/LikeButton.jsx (Constitution: User Experience Consistency)
- [ ] T064 [US3] Performance optimization for unlike operations (Constitution: Performance Requirements - <200ms API response)
- [ ] T065 [US3] Verify test coverage meets 80% threshold (Constitution: Testing Standards)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T066 [P] Add keyboard navigation support for like buttons (Constitution: User Experience Consistency - WCAG 2.1 AA)
- [ ] T067 [P] Add screen reader announcements for like/unlike actions (Constitution: User Experience Consistency - WCAG 2.1 AA)
- [ ] T068 [P] Add color contrast verification for like button states (Constitution: User Experience Consistency - WCAG 2.1 AA)
- [ ] T069 [P] Add focus indicators for keyboard users (Constitution: User Experience Consistency - WCAG 2.1 AA)
- [ ] T070 Code cleanup and refactoring (Constitution: Code Quality)
- [ ] T071 Performance optimization across all stories (Constitution: Performance Requirements)
- [ ] T072 [P] Add additional integration tests for cross-story flows in backend/tests/integration/ (Constitution: Testing Standards)
- [ ] T073 Security hardening (SQL injection prevention, input validation)
- [ ] T074 Run quickstart.md validation
- [ ] T075 Final code quality check: linting, formatting, and style (Constitution: Code Quality)
- [ ] T076 Final test coverage verification: ensure 80% threshold met (Constitution: Testing Standards)
- [ ] T077 Final performance benchmarking: verify all response times under 200ms (Constitution: Performance Requirements)
- [ ] T078 Final UX consistency review: verify consistent design patterns (Constitution: User Experience Consistency)
- [ ] T079 Final accessibility audit: verify WCAG 2.1 AA compliance (Constitution: User Experience Consistency)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Depends on LikeModel from US1 (T026) but can be implemented independently
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Depends on LikeModel from US1 (T026) and LikeButton from US1 (T030) but can be implemented independently

### Within Each User Story

- Tests MUST be written and FAIL before implementation (TDD approach)
- Models before services/routes
- Routes/components before integration
- Core implementation before optimization
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "Contract test for POST /api/products/:id/like in backend/tests/contract/test_like_api.js"
Task: "Contract test for GET /api/products/:id/like/status in backend/tests/contract/test_like_status_api.js"
Task: "Integration test for like product flow in backend/tests/integration/test_like_flow.js"
Task: "Unit tests for LikeModel CRUD operations in backend/tests/unit/test_like_model.js"
Task: "Unit tests for like API endpoints in backend/tests/unit/test_like_routes.js"

# Launch LikeButton and LikeModel together:
Task: "Create LikeModel with like, unlike, getByProductId, isLiked methods in backend/src/models/like.js"
Task: "Create LikeButton component in frontend/src/components/LikeButton.jsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing (TDD approach)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- All tasks follow the strict checklist format with Task ID, [P] marker (if applicable), [Story] label (for user story tasks), and file paths
- Total tasks: 79
- Tasks per user story: US1 (20), US2 (15), US3 (11)
- Parallel opportunities identified: 31 tasks marked [P]
- Independent test criteria defined for each user story
- MVP scope: User Story 1 (Like a Product) - 20 tasks
