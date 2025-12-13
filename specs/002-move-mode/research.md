# Research: Move Mode for Block Management

**Feature**: 002-move-mode  
**Date**: 2025-12-13

## Research Questions

### 1. How to track mouse position for insertion indicator?

**Decision**: Use React state with `onMouseMove` event on the canvas container.

**Rationale**: 
- Simple React pattern, no external dependencies
- Canvas already handles mouse events
- Can calculate nearest insertion point from mouse coordinates

**Alternatives Considered**:
- Global window event listener - rejected (unnecessary complexity, cleanup issues)
- CSS-only hover states - rejected (can't show indicator at calculated position)

### 2. How to calculate nearest valid insertion point?

**Decision**: Maintain a list of insertion point positions (calculated from rendered block positions) and find the closest one to cursor Y position.

**Rationale**:
- Block positions are known from DOM layout
- Simple distance calculation
- Can filter out invalid positions (inside block being moved)

**Implementation Approach**:
1. On mode activation, calculate all valid insertion point Y positions
2. On mouse move, find insertion point with minimum distance to cursor Y
3. Render indicator at that position

### 3. How to handle insertion points inside control structures?

**Decision**: Flatten all insertion points into a single list with parent context, then filter based on validity.

**Rationale**:
- Unified handling for top-level and nested insertion points
- Easy to filter out invalid targets (block's own children)
- Consistent UX across all container types

**Data Structure**:
```typescript
interface InsertionPoint {
  parentId: string | undefined;  // undefined = top level
  position: number;              // index within parent
  yPosition: number;             // screen Y coordinate
  containerType: 'root' | 'then' | 'else' | 'case' | 'default' | 'try' | 'catch' | 'loop';
}
```

### 4. How to prevent moving block into itself?

**Decision**: When calculating valid insertion points, exclude any points that are descendants of the block being moved.

**Rationale**:
- Simple tree traversal to find descendants
- Filter applied once when entering move mode
- No runtime checks needed during mouse move

### 5. State management for move mode?

**Decision**: Add move mode state to existing WorkflowContext.

**Rationale**:
- Centralized state management already exists
- Move mode affects multiple components (sidebar, canvas, blocks)
- Consistent with existing patterns

**State Shape**:
```typescript
interface MoveMode {
  active: boolean;
  type: 'add' | 'move';
  blockType?: BlockType;        // for 'add' mode
  blockId?: string;             // for 'move' mode
  insertionPoints: InsertionPoint[];
  hoveredInsertionPoint: InsertionPoint | null;
}
```

### 6. How to remove drag-and-drop cleanly?

**Decision**: Remove in phases:
1. Remove `draggable` attribute from all blocks
2. Remove `onDragStart`, `onDragEnd`, `onDragOver`, `onDrop` handlers
3. Delete `InsertionDropZone.tsx` component
4. Remove drag-related state from Canvas
5. Update E2E tests

**Rationale**:
- Systematic removal prevents orphaned code
- E2E tests will catch any missed functionality

## Technical Decisions Summary

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Mouse tracking | React state + onMouseMove | Simple, no dependencies |
| Insertion point calculation | Pre-calculate positions, find nearest | Efficient, predictable |
| Nested containers | Flattened list with parent context | Unified handling |
| Self-move prevention | Filter descendants on mode entry | One-time calculation |
| State management | Extend WorkflowContext | Consistent with existing patterns |
| Drag removal | Phased removal | Systematic, testable |

## No Clarifications Needed

All technical questions resolved through research. Ready for Phase 1 design.
