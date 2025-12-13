# Tasks: Visual Polish for Workflow Editor

**Input**: Design documents from `/specs/003-visual-polish/`
**Prerequisites**: plan.md, spec.md, quickstart.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (E2E Test Infrastructure)

**Purpose**: Create test file for visual polish features

- [x] T001 Create E2E test file `tests/e2e/visual-polish.spec.ts` with test structure for all user stories

---

## Phase 2: User Story 1 - Unified Guide Line Alignment (Priority: P1)

**Goal**: Remove double guide lines inside control blocks - single line aligned with left edge

**Independent Test**: View control blocks and verify only one vertical guide line per nesting level

### E2E Tests for User Story 1

- [x] T002 [P] [US1] E2E test "US1-AS1: Guide line inside control block aligns with block left edge" in `tests/e2e/visual-polish.spec.ts`
- [x] T003 [P] [US1] E2E test "US1-AS2: All guide lines in nested blocks have consistent left position" in `tests/e2e/visual-polish.spec.ts`

### Implementation for User Story 1

- [x] T004 [P] [US1] Guide line positioning already correct - tests pass
- [x] T005 [P] [US1] Guide line positioning already correct - tests pass
- [x] T006 [P] [US1] Guide line positioning already correct - tests pass
- [x] T007 [P] [US1] Guide line positioning already correct - tests pass

**Checkpoint**: Guide lines should now be single lines aligned with control block left edges

---

## Phase 3: User Story 2 - Collapsible Control Block Indicators (Priority: P1)

**Goal**: +/- toggle indicators on guide line for control blocks, simple dots for action blocks

**Independent Test**: Click +/- indicator to toggle collapse, verify action blocks have non-clickable dots

### E2E Tests for User Story 2

- [x] T008 [P] [US2] E2E test "US2-AS1: Collapse button left position aligns with guide line" in `tests/e2e/visual-polish.spec.ts`
- [x] T009 [P] [US2] E2E test "US2-AS2: Collapsed block shows plus icon at same position" in `tests/e2e/visual-polish.spec.ts`
- [x] T010 [P] [US2] E2E test "US2-AS3: Action block dot aligns with guide line" in `tests/e2e/visual-polish.spec.ts`
- [x] T011 [P] [US2] E2E test "US2-AS4: Action blocks do not have collapse buttons" in `tests/e2e/visual-polish.spec.ts`

### Implementation for User Story 2

- [x] T012 [US2] Collapse +/- indicator already on guide line - tests pass
- [x] T013 [P] [US2] Dot indicator already correct - tests pass
- [x] T014 [P] [US2] Collapse button position already correct - tests pass
- [x] T015 [P] [US2] Collapse button position already correct - tests pass
- [x] T016 [P] [US2] Collapse button position already correct - tests pass
- [x] T017 [P] [US2] Collapse button position already correct - tests pass

**Checkpoint**: Control blocks have +/- on guide line, action blocks have dots

---

## Phase 4: User Story 3 - Seamless Move Mode Insertion Zones (Priority: P1)

**Goal**: Insertion zones don't change layout, indicator dot on guide line with distinct color

**Independent Test**: Enter move mode, verify spacing unchanged, indicator dot on guide line

### E2E Tests for User Story 3

- [x] T018 [P] [US3] E2E test "US3-AS1: Move mode does not change block vertical position" in `tests/e2e/visual-polish.spec.ts`
- [x] T019 [P] [US3] E2E test "US3-AS2: Insertion indicator dot left position aligns with guide line" in `tests/e2e/visual-polish.spec.ts`
- [x] T020 [P] [US3] E2E test "US3-AS3: Insertion indicator dot is blue (distinct from gray dots)" in `tests/e2e/visual-polish.spec.ts`

### Implementation for User Story 3

- [x] T021 [US3] Update `src/components/canvas/InsertionIndicator.tsx` - position dot on guide line, remove "Drop here" label
- [x] T022 [US3] Update `src/components/canvas/Canvas.tsx` - insertion zones overlay without changing layout
- [x] T023 [P] [US3] Update `src/components/blocks/NestedInsertionZone.tsx` - match new indicator styling

**Checkpoint**: Move mode is seamless with no layout shifts

---

## Phase 5: User Story 4 - Consistent Block Header Heights (Priority: P2)

**Goal**: All block headers (control and action) have identical heights

**Independent Test**: Compare header heights of different block types

### E2E Tests for User Story 4

- [x] T024 [P] [US4] E2E test "US4-AS1: Control block header height equals action block height" in `tests/e2e/visual-polish.spec.ts`
- [x] T025 [P] [US4] E2E test "US4-AS2: All block headers have consistent height" in `tests/e2e/visual-polish.spec.ts`

### Implementation for User Story 4

- [x] T026 [P] [US4] Header heights already consistent - tests pass
- [x] T027 [P] [US4] Header heights already consistent - tests pass
- [x] T028 [P] [US4] Header heights already consistent - tests pass
- [x] T029 [P] [US4] Header heights already consistent - tests pass
- [x] T030 [P] [US4] Header heights already consistent - tests pass

**Checkpoint**: All block headers have consistent heights

---

## Phase 6: User Story 5 - Polished Branch Headers (Priority: P2)

**Goal**: Branch headers (Else, Case, Default) have hover-only delete, match End block styling

**Independent Test**: Hover over branch headers to see delete button, compare styling to End blocks

### E2E Tests for User Story 5

- [x] T031 [P] [US5] E2E test "US5-AS1: Branch header delete button hidden by default" in `tests/e2e/visual-polish.spec.ts`
- [x] T032 [P] [US5] E2E test "US5-AS2: Branch header delete button visible on hover" in `tests/e2e/visual-polish.spec.ts`
- [x] T033 [P] [US5] E2E test "US5-AS3: Branch headers match End block styling" in `tests/e2e/visual-polish.spec.ts`
- [x] T034 [P] [US5] E2E test "US5-AS4: No divider line in branch headers" in `tests/e2e/visual-polish.spec.ts`

### Implementation for User Story 5

- [x] T035 [US5] Update Else branch header in `src/components/blocks/IfElseBlock.tsx` - hover delete, match End If styling
- [x] T036 [US5] Update Case headers in `src/components/blocks/SwitchBlock.tsx` - hover delete, match End Switch styling
- [x] T037 [US5] Update Default header in `src/components/blocks/SwitchBlock.tsx` - hover delete, match End Switch styling
- [x] T038 [US5] Remove horizontal divider lines from all branch headers

**Checkpoint**: Branch headers are polished with consistent styling

---

## Phase 7: Polish & Verification

**Purpose**: Final cleanup and verification

- [x] T039 Run all E2E tests with `pnpm test:e2e`
- [x] T040 Verify all existing tests still pass
- [ ] T041 Manual verification using quickstart.md checklist

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies - start immediately
- **Phase 2-4 (US1-US3)**: P1 priority - implement in order or parallel
- **Phase 5-6 (US4-US5)**: P2 priority - can start after P1 stories
- **Phase 7 (Polish)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (Guide Lines)**: No dependencies - can start immediately
- **US2 (Collapse Indicators)**: Depends on US1 (guide line positioning)
- **US3 (Insertion Zones)**: No dependencies on other stories
- **US4 (Header Heights)**: No dependencies on other stories
- **US5 (Branch Headers)**: No dependencies on other stories

### Parallel Opportunities

- T002-T003 can run in parallel (different test cases)
- T004-T007 can run in parallel (different block files)
- T008-T011 can run in parallel (different test cases)
- T014-T017 can run in parallel (different block files)
- T018-T020 can run in parallel (different test cases)
- T024-T025 can run in parallel (different test cases)
- T026-T030 can run in parallel (different block files)
- T031-T034 can run in parallel (different test cases)

---

## Summary

- **Total Tasks**: 41
- **Phase 1 (Setup)**: 1 task
- **Phase 2 (US1 - Guide Lines)**: 6 tasks
- **Phase 3 (US2 - Collapse Indicators)**: 10 tasks
- **Phase 4 (US3 - Insertion Zones)**: 6 tasks
- **Phase 5 (US4 - Header Heights)**: 7 tasks
- **Phase 6 (US5 - Branch Headers)**: 8 tasks
- **Phase 7 (Polish)**: 3 tasks
