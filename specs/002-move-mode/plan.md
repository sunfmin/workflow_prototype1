# Implementation Plan: Move Mode for Block Management

**Branch**: `002-move-mode` | **Date**: 2025-12-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-move-mode/spec.md`

## Summary

Replace drag-and-drop with click-based "move mode" for adding and repositioning blocks in the workflow editor. Users click a block type in the sidebar to enter "add mode", or click "Move" on an existing block to enter "move mode". In either mode, a single insertion indicator appears at the cursor's nearest valid position. Clicking places the block. Escape cancels. This removes all drag-and-drop functionality and the cluttered drop zone UI.

## Technical Context

**Language/Version**: TypeScript (strict mode)  
**Package Manager**: pnpm  
**Primary Dependencies**: React, Vite, React Router, Tailwind CSS, Lucide, Material Symbols  
**Storage**: Browser localStorage (no backend API)  
**Testing**: Playwright E2E tests only  
**Target Platform**: Web browser (clickable prototype)  
**Project Type**: Single frontend application (existing workflow editor)  
**Constraints**: Prototype only - localStorage for all data persistence

**Existing Codebase Context**:
- WorkflowContext provides state management with `addBlock`, `moveBlock`, `deleteBlock` actions
- Sidebar has BlockItem components with drag handlers to remove
- Canvas renders blocks with InsertionDropZone components to remove
- Control blocks (IfElse, Switch, ForEach, TryCatch) have nested block rendering

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| E2E Testing Discipline | ✅ PASS | Will write E2E tests for move mode before implementation |
| Local Storage Data Layer | ✅ PASS | No changes to data layer - uses existing WorkflowContext |
| Component-Driven UI | ✅ PASS | New InsertionIndicator component, modify existing components |
| State Management | ✅ PASS | Add move mode state to WorkflowContext |
| Simplicity | ✅ PASS | Removing complexity (drag-and-drop) in favor of simpler click mode |

**All gates pass. Proceeding to Phase 0.**

## Project Structure

### Documentation (this feature)

```text
specs/002-move-mode/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── types/
│   └── workflow.ts              # Add MoveMode types
├── context/
│   └── WorkflowContext.tsx      # Add move mode state and actions
├── components/
│   ├── sidebar/
│   │   ├── BlockItem.tsx        # Remove drag, add click handler
│   │   └── Sidebar.tsx          # Pass selected block type state
│   ├── canvas/
│   │   ├── Canvas.tsx           # Remove InsertionDropZone, add InsertionIndicator
│   │   └── InsertionIndicator.tsx  # NEW: Single line indicator
│   └── blocks/
│       ├── BaseBlock.tsx        # Remove draggable, add Move button
│       ├── IfElseBlock.tsx      # Remove draggable, add Move button
│       ├── SwitchBlock.tsx      # Remove draggable, add Move button
│       ├── ForEachBlock.tsx     # Remove draggable, add Move button
│       ├── TryCatchBlock.tsx    # Remove draggable, add Move button
│       ├── InsertionDropZone.tsx  # DELETE this file
│       └── NestedBlockWrapper.tsx # Update for move mode
└── App.tsx                      # Wire move mode state

tests/
└── e2e/
    ├── block-move.spec.ts       # Update for new move mode
    └── block-add.spec.ts        # NEW: Test add mode
```

**Structure Decision**: Modify existing component structure. Add InsertionIndicator component, remove InsertionDropZone. Add move mode state to WorkflowContext.

## Complexity Tracking

No violations - this feature reduces complexity by removing drag-and-drop.
