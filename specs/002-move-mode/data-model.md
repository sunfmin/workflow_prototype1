# Data Model: Move Mode for Block Management

**Feature**: 002-move-mode  
**Date**: 2025-12-13

## New Types

### MoveMode State

```typescript
// Add to src/types/workflow.ts

type MoveModeType = 'add' | 'move';

interface InsertionPoint {
  id: string;                    // Unique identifier for this insertion point
  parentId: string | undefined;  // undefined = top level, otherwise block ID
  section?: string;              // 'then' | 'else' | 'try' | 'catch' | 'case:caseId' | 'default'
  position: number;              // Index within parent container
  yPosition: number;             // Screen Y coordinate for indicator placement
}

interface MoveMode {
  active: boolean;
  type: MoveModeType;
  blockType?: BlockType;         // For 'add' mode - which block type to add
  blockId?: string;              // For 'move' mode - which block is being moved
  hoveredPoint: InsertionPoint | null;  // Currently hovered insertion point
}
```

### Updated WorkflowContext Interface

```typescript
// Update in src/context/WorkflowContext.tsx

interface WorkflowContextType {
  // ... existing fields ...
  
  // Move mode state
  moveMode: MoveMode;
  
  // Move mode actions
  enterAddMode: (blockType: BlockType) => void;
  enterMoveMode: (blockId: string) => void;
  exitMoveMode: () => void;
  setHoveredPoint: (point: InsertionPoint | null) => void;
  confirmPlacement: () => void;
}
```

## State Transitions

### Add Mode Flow

```
IDLE → enterAddMode(blockType) → ADD_MODE_ACTIVE
ADD_MODE_ACTIVE → setHoveredPoint(point) → ADD_MODE_ACTIVE (with hovered point)
ADD_MODE_ACTIVE → confirmPlacement() → IDLE (block added)
ADD_MODE_ACTIVE → exitMoveMode() → IDLE (cancelled)
ADD_MODE_ACTIVE → Escape key → IDLE (cancelled)
```

### Move Mode Flow

```
IDLE → enterMoveMode(blockId) → MOVE_MODE_ACTIVE
MOVE_MODE_ACTIVE → setHoveredPoint(point) → MOVE_MODE_ACTIVE (with hovered point)
MOVE_MODE_ACTIVE → confirmPlacement() → IDLE (block moved)
MOVE_MODE_ACTIVE → exitMoveMode() → IDLE (cancelled)
MOVE_MODE_ACTIVE → Escape key → IDLE (cancelled)
```

## Initial State

```typescript
const initialMoveMode: MoveMode = {
  active: false,
  type: 'add',
  blockType: undefined,
  blockId: undefined,
  hoveredPoint: null,
};
```

## Existing Types (No Changes)

The following existing types remain unchanged:
- `Block` and all block type variants
- `Workflow`
- `BlockType`

## Relationship to Existing Data

- `MoveMode.blockId` references `Block.id` when moving existing blocks
- `MoveMode.blockType` uses existing `BlockType` enum when adding new blocks
- `InsertionPoint.parentId` references `Block.id` for nested containers
- `InsertionPoint.section` uses same format as existing `addBlockToParent` function
