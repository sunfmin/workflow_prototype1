# Quickstart: Move Mode for Block Management

**Feature**: 002-move-mode  
**Date**: 2025-12-13

## Prerequisites

- Node.js 18+
- pnpm installed
- Existing workflow editor codebase

## Development Setup

```bash
# Navigate to project
cd workflow_prototype1

# Install dependencies (if not already)
pnpm install

# Start dev server
pnpm dev

# In another terminal, run tests
pnpm test:e2e
```

## Testing the Feature

### Test 1: Add New Block via Click Mode

1. Open the workflow editor at `http://localhost:5173`
2. Click on "Set Variable" in the sidebar
3. Observe: Sidebar item should highlight, cursor should change
4. Move mouse over the canvas
5. Observe: A thin horizontal line should appear at valid insertion points
6. Click on an insertion point
7. Verify: New "Set Variable" block appears at that position

### Test 2: Move Existing Block

1. Open the workflow editor
2. Click on an existing block to select it
3. Click the "Move" button (or press M key)
4. Observe: Block should dim/highlight to show it's being moved
5. Move mouse to a different position
6. Observe: Insertion indicator appears at valid positions
7. Click to place the block
8. Verify: Block moves to new position

### Test 3: Cancel Operation

1. Enter add mode or move mode (as above)
2. Press Escape key
3. Verify: Mode exits, no changes made

### Test 4: Move Into Control Structure

1. Have a workflow with an If/Else block
2. Select a top-level block and click "Move"
3. Hover over the "Then" branch area
4. Observe: Insertion indicator appears inside the Then branch
5. Click to place
6. Verify: Block is now inside the Then branch

## E2E Test Commands

```bash
# Run all E2E tests
pnpm test:e2e

# Run only move mode tests
pnpm test:e2e tests/e2e/block-move.spec.ts

# Run only add mode tests  
pnpm test:e2e tests/e2e/block-add.spec.ts

# Run with UI for debugging
pnpm test:e2e --ui
```

## Key Files to Modify

| File | Change |
|------|--------|
| `src/types/workflow.ts` | Add MoveMode types |
| `src/context/WorkflowContext.tsx` | Add move mode state and actions |
| `src/components/sidebar/BlockItem.tsx` | Remove drag, add click handler |
| `src/components/canvas/Canvas.tsx` | Add InsertionIndicator, remove drop zones |
| `src/components/canvas/InsertionIndicator.tsx` | NEW: Render insertion line |
| `src/components/blocks/BaseBlock.tsx` | Remove draggable, add Move button |
| `src/components/blocks/InsertionDropZone.tsx` | DELETE |

## Verification Checklist

- [ ] Clicking sidebar block enters add mode
- [ ] Clicking existing block's Move button enters move mode
- [ ] Single insertion indicator appears on hover
- [ ] Clicking insertion point places/moves block
- [ ] Escape cancels operation
- [ ] Can place blocks into control structures
- [ ] No drag-and-drop functionality remains
- [ ] All E2E tests pass
