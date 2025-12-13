# Feature Specification: Move Mode for Block Management

**Feature Branch**: `002-move-mode`  
**Created**: 2025-12-13  
**Status**: Draft  
**Input**: User description: "Move mode for block repositioning and adding new blocks - remove drag-and-drop, click to pick up a block or select from sidebar, scroll freely, click insertion point to place"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add New Block via Click Mode (Priority: P1)

As a workflow designer, I want to click a block type in the sidebar and then click where I want to place it, so that I can add blocks to my workflow without drag-and-drop limitations.

**Why this priority**: Adding new blocks is the most fundamental operation. This replaces drag-and-drop for adding blocks, which is the primary use case.

**Independent Test**: Click a block type in the sidebar, scroll to desired location, click an insertion point, verify the new block is added at that location.

**Acceptance Scenarios**:

1. **Given** the sidebar with block types is visible, **When** I click a block type (e.g., "Set Variable"), **Then** the system enters "add mode" with that block type selected and visually indicated.
2. **Given** add mode is active, **When** I hover over valid insertion points on the canvas, **Then** a single thin insertion indicator line appears showing where the block would be placed.
3. **Given** add mode is active, **When** I click on a valid insertion point, **Then** a new block of the selected type is created at that position and add mode exits.
4. **Given** add mode is active, **When** I scroll the canvas, **Then** I can continue scrolling normally and the insertion indicator follows my cursor position.

---

### User Story 2 - Move Existing Block via Click Mode (Priority: P1)

As a workflow designer, I want to pick up an existing block and place it at a new position so that I can reorganize my workflow without drag-and-drop limitations.

**Why this priority**: Moving existing blocks is essential for workflow reorganization. This replaces drag-and-drop for moving blocks.

**Independent Test**: Select any block, click "Move", scroll to a different part of the workflow, click an insertion point, and verify the block moves to the new location.

**Acceptance Scenarios**:

1. **Given** a workflow with multiple blocks, **When** I click a block and then click "Move" (or press a keyboard shortcut), **Then** the system enters move mode with that block "picked up" and visually indicated as being moved.
2. **Given** move mode is active with a block picked up, **When** I hover over valid insertion points, **Then** a single thin insertion indicator line appears showing where the block would be placed.
3. **Given** move mode is active, **When** I click on a valid insertion point, **Then** the block is moved to that position and move mode exits.
4. **Given** move mode is active, **When** I scroll the canvas, **Then** I can continue scrolling normally and the insertion indicator follows my cursor position.

---

### User Story 3 - Cancel Operation (Priority: P1)

As a workflow designer, I want to cancel a move operation so that I can abort if I change my mind or made a mistake.

**Why this priority**: Essential for usability - users must be able to back out of an action. Without cancel, users could feel trapped.

**Independent Test**: Enter move mode, then press Escape or click Cancel, verify the block returns to its original position and move mode exits.

**Acceptance Scenarios**:

1. **Given** move mode is active, **When** I press the Escape key, **Then** move mode exits and the block remains in its original position.
2. **Given** move mode is active, **When** I click a "Cancel" button or click outside any valid insertion point, **Then** move mode exits and the block remains in its original position.
3. **Given** move mode is active, **When** I cancel the operation, **Then** any visual indicators (picked-up state, insertion lines) are removed.

---

### User Story 4 - Visual Feedback During Add/Move Mode (Priority: P2)

As a workflow designer, I want clear visual feedback during move mode so that I understand what is happening and where I can place the block.

**Why this priority**: Good UX requires clear feedback. Without it, users may be confused about the system state, but the core move functionality still works.

**Independent Test**: Enter move mode and verify visual indicators appear: the picked-up block is visually distinguished, valid insertion points show on hover, and the cursor indicates move mode.

**Acceptance Scenarios**:

1. **Given** move mode is active, **When** I look at the picked-up block, **Then** it is visually distinguished (e.g., dimmed, outlined, or with a "moving" badge).
2. **Given** move mode is active, **When** I move my cursor over the canvas, **Then** a single insertion indicator line appears at the nearest valid insertion point (not multiple drop zones cluttering the UI).
3. **Given** move mode is active, **When** I look at the cursor, **Then** it indicates move mode is active (e.g., move cursor or custom indicator).
4. **Given** move mode is active, **When** I hover over an invalid area (e.g., inside the block being moved), **Then** no insertion indicator appears.

---

### User Story 5 - Place Block Into Control Structures (Priority: P2)

As a workflow designer, I want to move blocks into and out of control structures (If/Else branches, Switch cases, ForEach loops, Try/Catch blocks) so that I can restructure complex workflows.

**Why this priority**: Important for full workflow editing capability, but basic same-level moves (P1) provide value first.

**Independent Test**: Pick up a block from the top level, move it into an If/Else "Then" branch, verify it appears in the correct location.

**Acceptance Scenarios**:

1. **Given** move mode is active with a top-level block, **When** I hover over a control structure's nested area (e.g., Then branch), **Then** valid insertion points within that structure are indicated.
2. **Given** move mode is active, **When** I click an insertion point inside a control structure, **Then** the block is moved into that structure at the specified position.
3. **Given** move mode is active with a nested block, **When** I click an insertion point at the top level, **Then** the block is moved out of its parent structure to the top level.

---

### User Story 6 - Keyboard Shortcuts (Priority: P3)

As a power user, I want to use keyboard shortcuts to enter move mode so that I can work more efficiently without reaching for the mouse.

**Why this priority**: Nice-to-have for power users, but mouse-based workflow is sufficient for most users.

**Independent Test**: Select a block with keyboard navigation, press the move shortcut (e.g., Ctrl+M or M), verify move mode activates.

**Acceptance Scenarios**:

1. **Given** a block is selected, **When** I press the move keyboard shortcut, **Then** move mode activates with that block picked up.
2. **Given** move mode is active, **When** I use arrow keys, **Then** the insertion indicator moves between valid insertion points.
3. **Given** move mode is active with insertion point selected via keyboard, **When** I press Enter, **Then** the block is moved to that position.

---

### Edge Cases

- What happens when the user tries to move a block into itself or its own children? → The system should not show insertion points inside the block being moved or its descendants.
- What happens when the user tries to move the only block in a required container? → The move should be allowed; empty containers are valid.
- What happens if the user clicks the same block's "Move" button while already in move mode? → Cancel the current move mode and restart with the new block.
- What happens during move mode if another user (in collaborative editing) modifies the workflow? → Out of scope for this feature; assume single-user editing.
- What happens if the target insertion point becomes invalid (e.g., parent deleted) before the user clicks? → The insertion indicator should disappear; clicking does nothing.

## Requirements *(mandatory)*

### Functional Requirements

#### Adding New Blocks
- **FR-001**: System MUST allow clicking a block type in the sidebar to enter "add mode"
- **FR-002**: System MUST display a single insertion indicator line at the cursor's nearest valid insertion point during add mode
- **FR-003**: System MUST create a new block at the clicked insertion point when user clicks during add mode
- **FR-004**: System MUST allow normal scrolling while in add mode

#### Moving Existing Blocks
- **FR-005**: System MUST provide a "Move" action accessible from each block (via button or keyboard shortcut)
- **FR-006**: System MUST enter a distinct "move mode" state when a block is picked up for moving
- **FR-007**: System MUST display a single insertion indicator line at the cursor's nearest valid insertion point during move mode
- **FR-008**: System MUST move the block to the clicked insertion point when user clicks during move mode
- **FR-009**: System MUST prevent moving a block into itself or its own descendants

#### Shared Behavior
- **FR-010**: System MUST exit add/move mode and restore original state when user presses Escape
- **FR-011**: System MUST visually distinguish the block being added/moved
- **FR-012**: System MUST support placing blocks into control structure containers (If/Else branches, Switch cases, ForEach loops, Try/Catch blocks)
- **FR-013**: System MUST update the workflow state atomically when an add/move is completed (for undo/redo support)

#### Removal of Drag-and-Drop
- **FR-014**: System MUST remove all drag-and-drop functionality for adding blocks from sidebar
- **FR-015**: System MUST remove all drag-and-drop functionality for moving existing blocks
- **FR-016**: System MUST remove InsertionDropZone component and related drop zone UI
- **FR-017**: System MUST remove draggable attribute from blocks

### Key Entities

- **Move Mode State**: Represents the active move operation; includes the block being moved, original position, and whether mode is active
- **Insertion Point**: A valid location where a block can be placed; defined by parent container ID and position index
- **Insertion Indicator**: Visual element showing where the block will be placed; appears at cursor's nearest valid insertion point

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can move a block to any valid position in a 50+ block workflow in under 10 seconds (including scrolling)
- **SC-002**: Users can successfully complete a block move operation on first attempt 95% of the time
- **SC-003**: The canvas displays at most one insertion indicator at a time during move mode (vs. multiple drop zones in drag-and-drop)
- **SC-004**: Users report move mode as "easier to use" than drag-and-drop for long workflows in usability testing
- **SC-005**: Move operations are fully undoable/redoable with existing undo/redo functionality
