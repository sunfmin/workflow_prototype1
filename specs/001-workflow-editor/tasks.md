# Tasks: Visual Workflow Editor

**Input**: Design documents from `/specs/001-workflow-editor/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: E2E tests included per constitution requirements (E2E Testing Discipline).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project with `pnpm create vite@latest . --template react-ts`
- [x] T002 Install dependencies: `pnpm add react-router-dom lucide-react uuid`
- [x] T003 Install dev dependencies: `pnpm add -D @types/uuid`
- [x] T004 [P] Initialize Tailwind CSS: `pnpm add -D tailwindcss postcss autoprefixer && pnpm dlx tailwindcss init -p`
- [x] T005 [P] Initialize shadcn/ui: `pnpm dlx shadcn@latest init --defaults`
- [x] T006 [P] Install Playwright: `pnpm add -D @playwright/test && pnpm dlx playwright install chromium`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Create localStorage wrapper with logging in `src/lib/storage.ts`
- [x] T008 [P] Define Block types in `src/types/workflow.ts` (Block, BlockType, Workflow interfaces)
- [x] T009 [P] Define Execution types in `src/types/execution.ts` (ExecutionContext, ConsoleEntry)
- [x] T010 [P] Create block definitions config in `src/lib/block-definitions.ts`
- [x] T011 [P] Create useLocalStorage hook in `src/hooks/useLocalStorage.ts`
- [x] T012 Create WorkflowContext provider in `src/context/WorkflowContext.tsx`
- [x] T013 [P] Create seed workflow data in `src/data/seed-workflow.ts`
- [x] T014 Setup React Router with base route in `src/App.tsx`
- [x] T015 Configure Playwright in `playwright.config.ts` (chromium only, list reporter, baseURL localhost:5173)
- [x] T016 Create E2E test helpers in `tests/e2e/utils/test-helpers.ts`
- [x] T017 Configure Tailwind with custom theme colors from design.html in `src/index.css`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Build a Workflow with Logic Blocks (Priority: P1) 🎯 MVP

**Goal**: Users can drag blocks from sidebar to canvas and see them connected visually

**Independent Test**: Drag blocks from sidebar onto canvas, verify they appear with proper visual connections

### E2E Tests for User Story 1

- [x] T018 [P] [US1] E2E test for sidebar block display in `tests/e2e/workflow-editor.spec.ts`
- [x] T019 [P] [US1] E2E test for block search/filter in `tests/e2e/workflow-editor.spec.ts`
- [x] T020 [P] [US1] E2E test for adding blocks to canvas in `tests/e2e/block-operations.spec.ts`

### Implementation for User Story 1

- [x] T021 [P] [US1] Create SearchInput component in `src/components/sidebar/SearchInput.tsx`
- [x] T022 [P] [US1] Create BlockItem component in `src/components/sidebar/BlockItem.tsx`
- [x] T023 [P] [US1] Create BlockCategory component in `src/components/sidebar/BlockCategory.tsx`
- [x] T024 [US1] Create Sidebar component in `src/components/sidebar/Sidebar.tsx`
- [x] T025 [P] [US1] Create TreeConnector component in `src/components/canvas/TreeConnector.tsx`
- [x] T026 [P] [US1] Create StartBlock component in `src/components/canvas/StartBlock.tsx`
- [x] T027 [P] [US1] Create AddBlockPlaceholder component in `src/components/canvas/AddBlockPlaceholder.tsx`
- [x] T028 [P] [US1] Create BaseBlock wrapper in `src/components/blocks/BaseBlock.tsx`
- [x] T029 [US1] Create Canvas component in `src/components/canvas/Canvas.tsx`
- [x] T030 [US1] Create WorkflowEditor page in `src/pages/WorkflowEditor.tsx`
- [x] T031 [US1] Implement drag-and-drop from sidebar to canvas using HTML5 DnD API

**Checkpoint**: User Story 1 complete - users can add blocks to canvas with visual connections

---

## Phase 4: User Story 2 - Configure Block Parameters (Priority: P1)

**Goal**: Users can edit block parameters inline (variable names, conditions, values)

**Independent Test**: Click on block, modify input fields, verify values persist and display correctly

### E2E Tests for User Story 2

- [x] T032 [P] [US2] E2E test for Set Variable block editing in `tests/e2e/block-operations.spec.ts`
- [x] T033 [P] [US2] E2E test for If/Else condition editing in `tests/e2e/block-operations.spec.ts`
- [x] T034 [P] [US2] E2E test for Wait duration editing in `tests/e2e/block-operations.spec.ts`

### Implementation for User Story 2

- [x] T035 [P] [US2] Create SetVariableBlock component in `src/components/blocks/SetVariableBlock.tsx`
- [x] T036 [P] [US2] Create PrintBlock component in `src/components/blocks/PrintBlock.tsx`
- [x] T037 [P] [US2] Create WaitBlock component in `src/components/blocks/WaitBlock.tsx`
- [x] T038 [US2] Add block parameter update handlers to WorkflowContext
- [x] T039 [US2] Wire inline inputs to context update functions in block components

**Checkpoint**: User Story 2 complete - users can configure all block parameters

---

## Phase 5: User Story 3 - Nest Blocks Within Control Structures (Priority: P2)

**Goal**: Users can nest blocks inside If/Else, Switch, For Each, Try/Catch control structures

**Independent Test**: Drag block into control structure body, verify it appears indented with visual hierarchy

### E2E Tests for User Story 3

- [x] T040 [P] [US3] E2E test for nesting blocks in If/Else in `tests/e2e/block-operations.spec.ts`
- [x] T041 [P] [US3] E2E test for nesting blocks in Try/Catch in `tests/e2e/block-operations.spec.ts`
- [x] T042 [P] [US3] E2E test for Switch case management in `tests/e2e/block-operations.spec.ts`

### Implementation for User Story 3

- [x] T043 [P] [US3] Create IfElseBlock component in `src/components/blocks/IfElseBlock.tsx`
- [x] T044 [P] [US3] Create SwitchBlock component in `src/components/blocks/SwitchBlock.tsx`
- [x] T045 [P] [US3] Create ForEachBlock component in `src/components/blocks/ForEachBlock.tsx`
- [x] T046 [P] [US3] Create TryCatchBlock component in `src/components/blocks/TryCatchBlock.tsx`
- [x] T047 [US3] Add nested block drop zones to control structure components
- [x] T048 [US3] Implement add/remove Else branch in IfElseBlock
- [x] T049 [US3] Implement add/remove cases in SwitchBlock

**Checkpoint**: User Story 3 complete - users can create complex nested workflows

---

## Phase 6: User Story 4 - Execute and Monitor Workflow (Priority: P2)

**Goal**: Users can run workflows and see execution status and console output

**Independent Test**: Create workflow with Print blocks, click Run, verify output appears in console

### E2E Tests for User Story 4

- [x] T050 [P] [US4] E2E test for workflow execution in `tests/e2e/workflow-execution.spec.ts`
- [x] T051 [P] [US4] E2E test for console output display in `tests/e2e/workflow-execution.spec.ts`
- [x] T052 [P] [US4] E2E test for execution status indicator in `tests/e2e/workflow-execution.spec.ts`

### Implementation for User Story 4

- [x] T053 [P] [US4] Create ExecutionContext provider in `src/context/ExecutionContext.tsx`
- [x] T054 [P] [US4] Create workflow executor engine in `src/lib/workflow-executor.ts`
- [x] T055 [P] [US4] Create useExecution hook in `src/hooks/useExecution.ts`
- [x] T056 [P] [US4] Create StatusIndicator component in `src/components/footer/StatusIndicator.tsx`
- [x] T057 [P] [US4] Create PanelTabs component in `src/components/footer/PanelTabs.tsx`
- [x] T058 [US4] Create Footer component in `src/components/footer/Footer.tsx`
- [x] T059 [US4] Create ActionButtons component with Run button in `src/components/header/ActionButtons.tsx`
- [x] T060 [US4] Wire Run button to workflow executor

**Checkpoint**: User Story 4 complete - users can execute workflows and see results

---

## Phase 7: User Story 5 - Manage Workflow State (Priority: P3)

**Goal**: Users can undo/redo changes and see save status

**Independent Test**: Make changes, click undo, verify previous state restored

### E2E Tests for User Story 5

- [x] T061 [P] [US5] E2E test for undo functionality in `tests/e2e/workflow-editor.spec.ts`
- [x] T062 [P] [US5] E2E test for redo functionality in `tests/e2e/workflow-editor.spec.ts`
- [x] T063 [P] [US5] E2E test for save timestamp display in `tests/e2e/workflow-editor.spec.ts`

### Implementation for User Story 5

- [x] T064 [US5] Add action history (undo/redo stack) to WorkflowContext
- [x] T065 [US5] Create WorkflowTitle component in `src/components/header/WorkflowTitle.tsx`
- [x] T066 [US5] Create Header component in `src/components/header/Header.tsx`
- [x] T067 [US5] Add Undo/Redo buttons to ActionButtons component
- [x] T068 [US5] Display "Last saved" timestamp in header

**Checkpoint**: User Story 5 complete - users can manage workflow state

---

## Phase 8: User Story 6 - Collapse and Expand Blocks (Priority: P3)

**Goal**: Users can collapse/expand control blocks to reduce visual clutter

**Independent Test**: Click collapse button on control block, verify nested content hidden

### E2E Tests for User Story 6

- [x] T069 [P] [US6] E2E test for collapse functionality in `tests/e2e/block-operations.spec.ts`
- [x] T070 [P] [US6] E2E test for expand functionality in `tests/e2e/block-operations.spec.ts`

### Implementation for User Story 6

- [x] T071 [US6] Add collapse/expand toggle to control block components
- [x] T072 [US6] Persist collapsed state in block data
- [x] T073 [US6] Add collapse button styling matching design.html

**Checkpoint**: User Story 6 complete - users can collapse/expand blocks

---

## Phase 9: User Story 7 - Move and Reorder Blocks (Priority: P2)

**Goal**: Users can drag existing blocks (including nested control blocks) to reorder them or move them into/out of control structures

**Independent Test**: Drag an existing block to a new position and verify it moves correctly

### E2E Tests for User Story 7

- [ ] T074 [P] [US7] E2E test for reordering blocks at top level in `tests/e2e/block-move.spec.ts`
- [ ] T075 [P] [US7] E2E test for moving block into control structure in `tests/e2e/block-move.spec.ts`
- [ ] T076 [P] [US7] E2E test for moving block out of control structure in `tests/e2e/block-move.spec.ts`

### Implementation for User Story 7

- [x] T077 [US7] Make existing blocks draggable with drag handle
- [x] T078 [US7] Add insertion drop zones between blocks (show only when dragging)
- [x] T079 [US7] Implement moveBlock action in WorkflowContext to handle position changes
- [ ] T080 [US7] Add visual drag preview when moving blocks
- [x] T081 [US7] Hide drop zones when not actively dragging to reduce visual noise
- [x] T082a [US7] Make control blocks (IfElse, Switch, ForEach, TryCatch) draggable
- [x] T082b [US7] Allow nested control blocks to be moved into other control structures
- [ ] T082c [US7] Prevent circular nesting (block cannot be dropped into itself)

**Checkpoint**: User Story 7 complete - users can reorganize workflow blocks including nested control blocks

---

## Phase 10: User Story 8 - Manage Multiple Workflows (Separate Page)

**Goal**: Users can manage workflows from a dedicated workflow list page, separate from the editor

**Independent Test**: Navigate to workflow list page, create a new workflow, verify navigation to editor

### E2E Tests for User Story 8

- [x] T083 [P] [US8] E2E test for workflow list page display in `tests/e2e/workflow-crud.spec.ts`
- [x] T084 [P] [US8] E2E test for creating new workflow from list page in `tests/e2e/workflow-crud.spec.ts`
- [x] T085 [P] [US8] E2E test for navigating to editor from list in `tests/e2e/workflow-crud.spec.ts`
- [ ] T086 [P] [US8] E2E test for deleting workflow from list in `tests/e2e/workflow-crud.spec.ts`
- [x] T087 [P] [US8] E2E test for back navigation from editor to list in `tests/e2e/workflow-crud.spec.ts`

### Implementation for User Story 8

- [x] T088 [US8] Create WorkflowListPage component in `src/pages/WorkflowListPage.tsx`
- [x] T089 [US8] Create WorkflowCard component in `src/components/workflow/WorkflowCard.tsx`
- [x] T090 [US8] Add route for workflow list page (/) and editor page (/workflow/:id)
- [x] T091 [US8] Update App.tsx with React Router routes
- [x] T092 [US8] Add back/home button to editor header for navigation
- [x] T093 [US8] Remove workflow dropdown from sidebar (replaced by list page)
- [ ] T094 [US8] Add workflow rename functionality on list page

**Checkpoint**: User Story 8 complete - users can manage workflows from dedicated page

---

## Phase 11: User Story 9 - Select and Interact with Blocks (Priority: P2)

**Goal**: Users can select blocks by clicking and see drop zones on hover

**Independent Test**: Click on a block to select it, hover over control block to see drop zones

### E2E Tests for User Story 9

- [ ] T094 [P] [US9] E2E test for block selection on click in `tests/e2e/block-selection.spec.ts`
- [ ] T095 [P] [US9] E2E test for block deselection in `tests/e2e/block-selection.spec.ts`
- [x] T096 [P] [US9] E2E test for drop zones on hover in `tests/e2e/drag-drop.spec.ts`

### Implementation for User Story 9

- [x] T097 [US9] Add selectedBlockId state to WorkflowContext
- [x] T098 [US9] Add selectBlock and deselectBlock actions
- [x] T099 [US9] Update block components to show selected state styling
- [x] T100 [US9] Add onClick handler to blocks for selection
- [x] T101 [US9] Add onMouseEnter/onMouseLeave to control blocks for hover drop zones
- [x] T102 [US9] Update drop zones to show on hover instead of always visible
- [x] T103 [US9] Add canvas click handler to deselect blocks

**Checkpoint**: User Story 9 complete - users can select blocks and see drop zones on hover

---

## Phase 12: Guide Line Fold/Unfold and Consistent Indentation

**Goal**: Move collapse/expand controls to left guide line and standardize indentation width

**Independent Test**: Click +/- on guide line to fold/unfold blocks, verify consistent indentation at all levels

### E2E Tests for Guide Line Controls

- [ ] T108 [P] E2E test for fold/unfold via guide line click in `tests/e2e/block-operations.spec.ts`
- [ ] T109 [P] E2E test for consistent indentation width in `tests/e2e/block-operations.spec.ts`

### Implementation for Guide Line Controls

- [x] T110 Remove collapse/expand button from control block headers
- [x] T111 Add +/- collapse button to left guide line in Canvas.tsx
- [x] T112 Style guide line collapse button to match design (circular, positioned on tree line)
- [x] T113 Wire guide line button click to toggleCollapse action
- [x] T114 Use compact indentation width (pl-12) for all nesting levels
- [x] T115 Update IfElseBlock indentation to use compact width
- [x] T116 Update SwitchBlock indentation to use compact width
- [x] T117 Update ForEachBlock indentation to use compact width
- [x] T118 Update TryCatchBlock indentation to use compact width
- [x] T119 Create InsertionDropZone component for block repositioning
- [x] T120 Add InsertionDropZone between blocks in Canvas.tsx
- [x] T121 Wire InsertionDropZone to moveBlock action
- [x] T122 Unify delete icon to trash can (delete) for all block types

**Checkpoint**: Guide line controls complete - fold/unfold on guide line, compact indentation, block moving works

---

## Phase 13: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting multiple user stories

- [ ] T123 [P] Add dark mode toggle and persist theme preference
- [x] T124 [P] Add custom scrollbar styling matching design.html
- [x] T125 [P] Add Material Symbols icons via Google Fonts
- [x] T126 Verify all E2E tests pass with `pnpm test:e2e`
- [x] T127 Run quickstart.md validation - verify setup steps work
- [ ] T128 Final code cleanup and remove unused imports

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - US1 and US2 are both P1 priority - can run in parallel
  - US3 and US4 are both P2 priority - can run in parallel after P1
  - US5 and US6 are both P3 priority - can run in parallel after P2
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: No dependencies on other stories - MVP core
- **User Story 2 (P1)**: No dependencies - can parallel with US1
- **User Story 3 (P2)**: Builds on US1 block rendering, but independently testable
- **User Story 4 (P2)**: Requires blocks from US1-3 to execute, but independently testable
- **User Story 5 (P3)**: Enhances US1-4, independently testable
- **User Story 6 (P3)**: Enhances US3 control blocks, independently testable

### Parallel Opportunities

**Phase 2 (Foundational)**:
- T008, T009, T010, T011, T013 can all run in parallel

**Phase 3 (US1)**:
- T018, T019, T020 (tests) can run in parallel
- T021, T022, T023, T025, T026, T027, T028 can run in parallel

**Phase 4 (US2)**:
- T032, T033, T034 (tests) can run in parallel
- T035, T036, T037 can run in parallel

**Phase 5 (US3)**:
- T040, T041, T042 (tests) can run in parallel
- T043, T044, T045, T046 can run in parallel

---

## Implementation Strategy

### MVP First (User Stories 1 + 2)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (add blocks to canvas)
4. Complete Phase 4: User Story 2 (configure block parameters)
5. **STOP and VALIDATE**: Test US1 + US2 independently
6. Deploy/demo basic workflow builder

### Full Feature Delivery

1. Setup + Foundational → Foundation ready
2. US1 + US2 → Basic workflow building (MVP)
3. US3 → Nested control structures
4. US4 → Workflow execution
5. US5 → Undo/redo
6. US6 → Collapse/expand
7. Polish → Final touches

---

## Summary

- **Total Tasks**: 128
- **Phase 1 (Setup)**: 6 tasks
- **Phase 2 (Foundational)**: 11 tasks
- **Phase 3 (US1)**: 14 tasks
- **Phase 4 (US2)**: 8 tasks
- **Phase 5 (US3)**: 10 tasks
- **Phase 6 (US4)**: 11 tasks
- **Phase 7 (US5)**: 8 tasks
- **Phase 8 (US6)**: 5 tasks
- **Phase 9 (US7 - Move Blocks)**: 11 tasks
- **Phase 10 (US8 - Workflow List Page)**: 12 tasks
- **Phase 11 (US9 - Block Selection)**: 10 tasks
- **Phase 12 (Guide Line Controls)**: 16 tasks
- **Phase 13 (Polish)**: 6 tasks

**MVP Scope**: Phases 1-4 (US1 + US2) = 39 tasks
**Full Feature Scope**: Phases 1-13 = 128 tasks
