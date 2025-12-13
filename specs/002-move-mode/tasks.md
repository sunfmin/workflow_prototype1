# Tasks: Move Mode for Block Management

**Input**: Design documents from `/specs/002-move-mode/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Remove Drag-and-Drop (Cleanup)

**Purpose**: Remove all existing drag-and-drop functionality before implementing move mode

- [x] T001 Remove `draggable` attribute and drag handlers from `src/components/blocks/BaseBlock.tsx`
- [x] T002 [P] Remove `draggable` attribute and drag handlers from `src/components/blocks/IfElseBlock.tsx`
- [x] T003 [P] Remove `draggable` attribute and drag handlers from `src/components/blocks/SwitchBlock.tsx`
- [x] T004 [P] Remove `draggable` attribute and drag handlers from `src/components/blocks/ForEachBlock.tsx`
- [x] T005 [P] Remove `draggable` attribute and drag handlers from `src/components/blocks/TryCatchBlock.tsx`
- [x] T006 Remove drag handlers from `src/components/sidebar/BlockItem.tsx`
- [x] T007 Delete `src/components/blocks/InsertionDropZone.tsx`
- [x] T008 Remove InsertionDropZone imports and usage from `src/components/canvas/Canvas.tsx`
- [x] T009 Remove drag-related state (`isDraggingBlock`, `draggedBlockType`) from `src/components/canvas/Canvas.tsx`
- [x] T010 Remove `onDragStart`, `onDragEnd` props from `src/components/blocks/BlockRenderer.tsx`
- [x] T011 Update `src/App.tsx` to remove drag state passing
- [x] T012 Delete or update `tests/e2e/block-move.spec.ts` to remove drag-based tests
- [x] T013 Delete or update `tests/e2e/drag-drop.spec.ts` to remove drag-based tests

**Checkpoint**: All drag-and-drop code removed. App should still render but adding/moving blocks won't work yet.

---

## Phase 2: Foundational (Move Mode Infrastructure)

**Purpose**: Core infrastructure for move mode that MUST be complete before user stories

- [x] T014 Add `MoveMode` and `InsertionPoint` types to `src/types/workflow.ts`
- [x] T015 Add move mode state to WorkflowContext in `src/context/WorkflowContext.tsx`
- [x] T016 Add `enterAddMode`, `enterMoveMode`, `exitMoveMode`, `setHoveredPoint`, `confirmPlacement` actions to WorkflowContext
- [x] T017 Add keyboard listener for Escape key to exit move mode in `src/App.tsx`
- [x] T018 Create `src/components/canvas/InsertionIndicator.tsx` component (single horizontal line)

**Checkpoint**: Move mode infrastructure ready. User story implementation can begin.

---

## Phase 3: User Story 1 - Add New Block via Click Mode (Priority: P1) 🎯 MVP

**Goal**: Click a block type in sidebar, then click canvas to place it

**Independent Test**: Click "Set Variable" in sidebar, click on canvas, verify block is added

### E2E Tests for User Story 1

- [ ] T019 [P] [US1] E2E test for clicking sidebar block enters add mode in `tests/e2e/block-add.spec.ts`
- [ ] T020 [P] [US1] E2E test for clicking canvas places new block in `tests/e2e/block-add.spec.ts`
- [ ] T021 [P] [US1] E2E test for Escape cancels add mode in `tests/e2e/block-add.spec.ts`

### Implementation for User Story 1

- [x] T022 [US1] Update `src/components/sidebar/BlockItem.tsx` to call `enterAddMode` on click instead of drag
- [x] T023 [US1] Update `src/components/sidebar/Sidebar.tsx` to show selected state when in add mode
- [x] T024 [US1] Add mouse move handler to `src/components/canvas/Canvas.tsx` to track cursor position
- [x] T025 [US1] Calculate insertion points and render InsertionIndicator in `src/components/canvas/Canvas.tsx`
- [x] T026 [US1] Add click handler to Canvas to call `confirmPlacement` when in add mode
- [x] T027 [US1] Implement `confirmPlacement` for add mode in WorkflowContext (create new block at hovered point)

**Checkpoint**: User Story 1 complete - can add blocks by clicking sidebar then clicking canvas

---

## Phase 4: User Story 2 - Move Existing Block via Click Mode (Priority: P1)

**Goal**: Click "Move" on existing block, then click to place it at new position

**Independent Test**: Click Move on a block, click different position, verify block moves

### E2E Tests for User Story 2

- [ ] T028 [P] [US2] E2E test for clicking Move button enters move mode in `tests/e2e/block-move.spec.ts`
- [ ] T029 [P] [US2] E2E test for clicking canvas moves block in `tests/e2e/block-move.spec.ts`
- [ ] T030 [P] [US2] E2E test for Escape cancels move mode in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 2

- [x] T031 [US2] Add "Move" button to `src/components/blocks/BaseBlock.tsx` that calls `enterMoveMode`
- [ ] T032 [P] [US2] Add "Move" button to `src/components/blocks/IfElseBlock.tsx`
- [ ] T033 [P] [US2] Add "Move" button to `src/components/blocks/SwitchBlock.tsx`
- [ ] T034 [P] [US2] Add "Move" button to `src/components/blocks/ForEachBlock.tsx`
- [ ] T035 [P] [US2] Add "Move" button to `src/components/blocks/TryCatchBlock.tsx`
- [ ] T036 [US2] Filter out invalid insertion points (block's own descendants) in Canvas
- [ ] T037 [US2] Implement `confirmPlacement` for move mode in WorkflowContext (move block to hovered point)
- [ ] T038 [US2] Add visual styling to show block being moved (dimmed/outlined)

**Checkpoint**: User Story 2 complete - can move blocks by clicking Move then clicking new position

---

## Phase 5: User Story 3 - Cancel Operation (Priority: P1)

**Goal**: Press Escape or click Cancel to abort add/move operation

**Independent Test**: Enter add/move mode, press Escape, verify mode exits with no changes

### E2E Tests for User Story 3

- [ ] T039 [P] [US3] E2E test for Escape key cancels add mode in `tests/e2e/block-add.spec.ts`
- [ ] T040 [P] [US3] E2E test for Escape key cancels move mode in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 3

- [ ] T041 [US3] Ensure Escape key handler calls `exitMoveMode` (already added in T017)
- [ ] T042 [US3] Add click-outside handler to exit mode when clicking non-insertion areas

**Checkpoint**: User Story 3 complete - can cancel any operation with Escape

---

## Phase 6: User Story 4 - Visual Feedback (Priority: P2)

**Goal**: Clear visual indicators during add/move mode

**Independent Test**: Enter mode, verify cursor changes, block highlights, indicator visible

### E2E Tests for User Story 4

- [ ] T043 [P] [US4] E2E test for insertion indicator visibility in `tests/e2e/block-add.spec.ts`
- [ ] T044 [P] [US4] E2E test for block being moved has visual distinction in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 4

- [ ] T045 [US4] Style InsertionIndicator with animation/color in `src/components/canvas/InsertionIndicator.tsx`
- [ ] T046 [US4] Add cursor style change when in add/move mode in `src/components/canvas/Canvas.tsx`
- [ ] T047 [US4] Add "moving" visual state to block being moved in block components
- [ ] T048 [US4] Add selected state styling to sidebar BlockItem when in add mode

**Checkpoint**: User Story 4 complete - clear visual feedback during all operations

---

## Phase 7: User Story 5 - Place Block Into Control Structures (Priority: P2)

**Goal**: Add/move blocks into If/Else branches, Switch cases, ForEach loops, Try/Catch blocks

**Independent Test**: Move a block into an If/Else "Then" branch, verify it appears there

### E2E Tests for User Story 5

- [ ] T049 [P] [US5] E2E test for adding block into If/Else Then branch in `tests/e2e/block-add.spec.ts`
- [ ] T050 [P] [US5] E2E test for moving block into control structure in `tests/e2e/block-move.spec.ts`
- [ ] T051 [P] [US5] E2E test for moving block out of control structure in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 5

- [ ] T052 [US5] Calculate insertion points for nested containers in Canvas
- [ ] T053 [US5] Update `NestedBlockWrapper.tsx` to participate in insertion point calculation
- [ ] T054 [US5] Render InsertionIndicator inside control structures when hovering nested areas
- [ ] T055 [US5] Handle nested parentId format in `confirmPlacement` (e.g., "blockId:then", "blockId:case:caseId")

**Checkpoint**: User Story 5 complete - can add/move blocks into any valid container

---

## Phase 8: User Story 6 - Keyboard Shortcuts (Priority: P3)

**Goal**: Keyboard shortcuts for power users

**Independent Test**: Select block, press M, verify move mode activates

### E2E Tests for User Story 6

- [ ] T056 [P] [US6] E2E test for M key enters move mode on selected block in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 6

- [ ] T057 [US6] Add keyboard listener for M key to enter move mode on selected block
- [ ] T058 [US6] Add keyboard listener for arrow keys to navigate insertion points (optional)

**Checkpoint**: User Story 6 complete - keyboard shortcuts work

---

## Phase 9: Polish & Verification

**Purpose**: Final cleanup and verification

- [ ] T059 Run all E2E tests with `pnpm test:e2e`
- [ ] T060 Verify quickstart.md scenarios work manually
- [ ] T061 Remove any unused imports and dead code
- [ ] T062 Update existing E2E tests that may have broken due to drag removal

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Cleanup)**: No dependencies - start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Phase 2 completion
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (Add Block)**: Can start after Phase 2 - No dependencies on other stories
- **US2 (Move Block)**: Can start after Phase 2 - No dependencies on other stories
- **US3 (Cancel)**: Can start after Phase 2 - Builds on US1/US2 handlers
- **US4 (Visual Feedback)**: Can start after US1/US2 - Enhances existing functionality
- **US5 (Control Structures)**: Can start after US1/US2 - Extends placement logic
- **US6 (Keyboard)**: Can start after US2 - Adds shortcuts to existing functionality

### Parallel Opportunities

- T002-T005 can run in parallel (different block files)
- T019-T021 can run in parallel (different test cases)
- T028-T030 can run in parallel (different test cases)
- T032-T035 can run in parallel (different block files)

---

## Summary

- **Total Tasks**: 62
- **Phase 1 (Cleanup)**: 13 tasks
- **Phase 2 (Foundational)**: 5 tasks
- **Phase 3 (US1 - Add Block)**: 9 tasks
- **Phase 4 (US2 - Move Block)**: 11 tasks
- **Phase 5 (US3 - Cancel)**: 4 tasks
- **Phase 6 (US4 - Visual)**: 6 tasks
- **Phase 7 (US5 - Control Structures)**: 7 tasks
- **Phase 8 (US6 - Keyboard)**: 3 tasks
- **Phase 9 (Polish)**: 4 tasks

**MVP Scope**: Phase 1 + Phase 2 + Phase 3 (US1) = 27 tasks
**Full Feature Scope**: All phases = 62 tasks
