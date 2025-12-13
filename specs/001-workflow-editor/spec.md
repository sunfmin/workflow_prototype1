# Feature Specification: Visual Workflow Editor

**Feature Branch**: `001-workflow-editor`  
**Created**: 2024-12-13  
**Status**: Draft  
**Input**: User description: "Create specs with design html file design.html"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Build a Workflow with Logic Blocks (Priority: P1)

A user wants to create an automated workflow by visually assembling logic and control flow blocks. They open the workflow editor, browse available blocks in the sidebar, and drag blocks onto the canvas to build their workflow logic.

**Why this priority**: Core functionality - without the ability to add and arrange blocks, the editor has no value.

**Independent Test**: Can be fully tested by dragging blocks from the sidebar onto the canvas and verifying they appear in the correct position with proper visual connections.

**Acceptance Scenarios**:

1. **Given** the workflow editor is open, **When** the user drags an "If/Else" block from the sidebar to the canvas, **Then** the block appears on the canvas with proper visual styling and connection points
2. **Given** a workflow with existing blocks, **When** the user drags a new block below an existing block, **Then** the new block is connected visually with tree lines and connectors
3. **Given** the sidebar is visible, **When** the user searches for "switch" in the search field, **Then** only blocks matching the search term are displayed

---

### User Story 2 - Configure Block Parameters (Priority: P1)

A user needs to configure the behavior of workflow blocks by setting variables, conditions, and values. They click on a block and edit its parameters inline.

**Why this priority**: Blocks without configurable parameters cannot perform meaningful logic.

**Independent Test**: Can be fully tested by clicking on a block and modifying its input fields, then verifying the values persist.

**Acceptance Scenarios**:

1. **Given** a "Set Variable" block on the canvas, **When** the user edits the variable name field, **Then** the new variable name is displayed in the block
2. **Given** an "If/Else" block on the canvas, **When** the user sets the condition to check a variable, **Then** the condition is displayed in the block header
3. **Given** a "Wait" block on the canvas, **When** the user enters a duration value, **Then** the duration is displayed with the unit label

---

### User Story 3 - Nest Blocks Within Control Structures (Priority: P2)

A user wants to create complex workflows by nesting blocks inside control structures like If/Else, For Each, Try/Catch, and Switch blocks. They can drag blocks directly into the drop zones within control structures.

**Why this priority**: Enables complex workflow logic but depends on basic block placement working first.

**Independent Test**: Can be fully tested by dragging a block into the body of a control structure and verifying it appears indented with proper visual hierarchy.

**Acceptance Scenarios**:

1. **Given** an "If/Else" block on the canvas, **When** the user drags a "Print" block into the "If" branch drop zone, **Then** the Print block appears indented within the If section with indent guides
2. **Given** a "Try/Catch" block on the canvas, **When** the user drags blocks into both Try and Catch section drop zones, **Then** each section displays its blocks with proper visual separation
3. **Given** a "Switch" block on the canvas, **When** the user adds a new case, **Then** a new case section appears with a drop zone for nested blocks
4. **Given** a "For Each" block on the canvas, **When** the user drags a block into the loop body drop zone, **Then** the block appears inside the For Each with proper indentation

---

### User Story 4 - Execute and Monitor Workflow (Priority: P2)

A user wants to run their workflow and see the execution status. They click the "Run Workflow" button and observe the workflow execution.

**Why this priority**: Validates that the workflow actually works, but requires blocks to be placed first.

**Independent Test**: Can be fully tested by creating a simple workflow with a Print block and clicking Run, then verifying output appears.

**Acceptance Scenarios**:

1. **Given** a valid workflow on the canvas, **When** the user clicks "Run Workflow", **Then** the workflow executes and the status indicator shows "Ready" when complete
2. **Given** a workflow is running, **When** an error occurs, **Then** the error is caught by Try/Catch blocks if present
3. **Given** a workflow with Print blocks, **When** the workflow runs, **Then** output is visible in the Console panel

---

### User Story 5 - Manage Workflow State (Priority: P3)

A user wants to undo/redo changes, save their work, and manage the workflow lifecycle.

**Why this priority**: Quality-of-life features that enhance usability but are not core to workflow creation.

**Independent Test**: Can be fully tested by making changes, clicking undo, and verifying the previous state is restored.

**Acceptance Scenarios**:

1. **Given** the user has made changes to the workflow, **When** they click the Undo button, **Then** the last change is reverted
2. **Given** the user has undone a change, **When** they click the Redo button, **Then** the change is reapplied
3. **Given** the workflow has been modified, **When** changes are saved, **Then** the "Last saved" timestamp updates

---

### User Story 7 - Move and Reorder Blocks (Priority: P2)

A user wants to reorganize their workflow by moving blocks to different positions. They can drag existing blocks (including control blocks like If/Else, Switch, etc.) to reorder them or move them into/out of other control structures.

**Why this priority**: Essential for workflow editing - users need to reorganize blocks as they refine their logic.

**Independent Test**: Can be fully tested by dragging an existing block to a new position and verifying it moves correctly.

**Acceptance Scenarios**:

1. **Given** a workflow with multiple blocks, **When** the user drags a block to a position between two other blocks, **Then** the block is inserted at that position
2. **Given** a block outside a control structure, **When** the user drags it into an If/Else branch, **Then** the block moves inside the control structure
3. **Given** a block inside a control structure, **When** the user drags it outside, **Then** the block moves to the top level of the workflow
4. **Given** a block is being dragged, **When** hovering over valid drop zones, **Then** visual indicators show where the block will be placed
5. **Given** a nested control block (e.g., If/Else inside another If/Else), **When** the user drags it to another control structure, **Then** the entire nested block moves with all its children
6. **Given** a control block at top level, **When** the user drags it into another control block's branch, **Then** the control block becomes nested inside the target

---

### User Story 8 - Manage Multiple Workflows (Priority: P2)

A user wants to create, view, switch between, and delete multiple workflows. They access a dedicated workflow list page to manage their collection of workflows, separate from the editor.

**Why this priority**: Users need to work on multiple workflows and organize their work.

**Independent Test**: Can be fully tested by navigating to the workflow list page, creating a new workflow, and verifying it appears in the list.

**Acceptance Scenarios**:

1. **Given** the application is open, **When** the user navigates to the workflow list page, **Then** all saved workflows are displayed as cards with names and last modified dates
2. **Given** the workflow list page is displayed, **When** the user clicks "New Workflow", **Then** a new empty workflow is created and the user is navigated to the editor
3. **Given** the workflow list page is displayed, **When** the user clicks on a workflow card, **Then** that workflow is opened in the editor
4. **Given** a workflow card in the list, **When** the user clicks the delete button, **Then** the workflow is removed after confirmation
5. **Given** the workflow editor is open, **When** the user clicks the back/home button, **Then** they are navigated back to the workflow list page

---

### User Story 6 - Collapse and Expand Blocks (Priority: P3)

A user wants to collapse complex nested blocks to reduce visual clutter and focus on specific parts of the workflow. The collapse/expand controls are located on the left guide line (tree connector), not on the block header.

**Why this priority**: Improves usability for complex workflows but not essential for basic functionality.

**Independent Test**: Can be fully tested by clicking the +/- button on the guide line and verifying the nested content is hidden/shown.

**Acceptance Scenarios**:

1. **Given** an expanded control block with nested content, **When** the user clicks the "-" button on the left guide line, **Then** the nested content is hidden and the block shows a collapsed state
2. **Given** a collapsed block, **When** the user clicks the "+" button on the left guide line, **Then** the nested content becomes visible again
3. **Given** a control block on the canvas, **When** viewing the block, **Then** the collapse/expand button appears on the left guide line (not on the block header)
4. **Given** multiple nesting levels, **When** viewing the workflow, **Then** all indentation widths are consistent (same width at all nesting levels)

---

### User Story 9 - Select and Interact with Blocks (Priority: P2)

A user wants to select blocks by clicking on them to perform actions like viewing details, copying, or preparing for deletion. Drop zones appear when hovering over control blocks to indicate where new blocks can be added.

**Why this priority**: Essential for intuitive block interaction and reduces visual clutter by showing drop zones only when relevant.

**Independent Test**: Can be fully tested by clicking on a block and verifying it shows a selected state, and hovering over a control block to see drop zones appear.

**Acceptance Scenarios**:

1. **Given** a block on the canvas, **When** the user clicks on it, **Then** the block shows a selected state with a visual highlight
2. **Given** a block is selected, **When** the user clicks elsewhere on the canvas, **Then** the block is deselected
3. **Given** a control block on the canvas, **When** the user hovers over it, **Then** drop zones become visible inside the control structure
4. **Given** a control block on the canvas, **When** the user moves the mouse away, **Then** drop zones are hidden to reduce visual clutter
5. **Given** multiple blocks on the canvas, **When** the user clicks on a different block, **Then** the previous selection is cleared and the new block is selected

---

### Edge Cases

- What happens when the user drags a block to an invalid drop location?
- How does the system handle deeply nested blocks (e.g., 10+ levels)?
- What happens when the user tries to delete a block that contains nested blocks?
- How does the system behave when a workflow has circular references or infinite loops?
- What happens when the user tries to run an empty workflow?
- What happens when the user tries to delete the last workflow?
- What happens when moving a control block into itself (circular nesting)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a sidebar with categorized workflow blocks (Logic & Control, Math & Data, Actions)
- **FR-002**: System MUST allow users to search/filter blocks in the sidebar by name
- **FR-003**: System MUST support drag-and-drop of blocks from sidebar to canvas
- **FR-004**: System MUST display blocks with visual connectors showing execution flow (tree lines, horizontal connectors)
- **FR-005**: System MUST support the following Logic & Control blocks: If/Else, Switch, For Each, Try/Catch
- **FR-006**: System MUST support the following Math & Data blocks: Set Variable
- **FR-007**: System MUST support the following Action blocks: Print to Console, Wait
- **FR-008**: System MUST allow inline editing of block parameters (variable names, conditions, values, durations)
- **FR-009**: System MUST support nesting blocks within control structures with visual indentation
- **FR-010**: System MUST display a Start block as the workflow entry point
- **FR-011**: System MUST provide an "Add next block" placeholder for adding blocks at the end of sequences
- **FR-012**: System MUST support collapsing and expanding control blocks via +/- buttons on the left guide line
- **FR-013**: System MUST provide Undo and Redo functionality
- **FR-014**: System MUST provide a "Run Workflow" action to execute the workflow
- **FR-015**: System MUST display workflow status (Ready, Running, Error) in the footer
- **FR-016**: System MUST allow editing the workflow name
- **FR-017**: System MUST display "Last saved" timestamp
- **FR-018**: System MUST support light and dark themes
- **FR-019**: System MUST provide Console, Variables, and Problems panels in the footer
- **FR-020**: System MUST allow removing Else blocks from If/Else structures
- **FR-021**: System MUST allow adding and removing cases in Switch blocks
- **FR-022**: System MUST display current cursor position (line, column) in the footer
- **FR-023**: System MUST support drag-and-drop of blocks directly into control structure drop zones (If/Else branches, Try/Catch sections, Switch cases, For Each body)
- **FR-024**: System MUST allow moving existing blocks by dragging them to new positions
- **FR-025**: System MUST show visual drop zone indicators when hovering over control blocks or dragging blocks
- **FR-026**: System MUST support creating new workflows from a dedicated workflow list page
- **FR-027**: System MUST display a workflow list page showing all saved workflows as cards
- **FR-028**: System MUST support navigating from workflow list to editor and back
- **FR-029**: System MUST support deleting workflows with confirmation from the list page
- **FR-030**: System MUST allow deleting blocks (including control blocks with nested content)
- **FR-031**: System MUST support selecting blocks by clicking on them
- **FR-032**: System MUST show a visual highlight on selected blocks
- **FR-033**: System MUST show drop zones on hover over control blocks (not always visible)
- **FR-034**: System MUST deselect blocks when clicking elsewhere on the canvas
- **FR-035**: System MUST support moving nested control blocks (e.g., If/Else) into other control structures
- **FR-036**: System MUST display collapse/expand controls (+/-) on the left guide line, not on block headers
- **FR-037**: System MUST use compact indentation width for all nesting levels to reduce horizontal space usage
- **FR-038**: System MUST show insertion drop zones between blocks when dragging to allow repositioning
- **FR-039**: System MUST use a unified trash can (delete) icon for all block delete buttons

### Key Entities

- **Workflow**: A named collection of blocks representing an automated process; has a name, last saved timestamp, and execution status
- **Block**: A single unit of workflow logic; has a type, parameters, and optional nested blocks
- **Block Category**: A grouping of related block types (Logic & Control, Math & Data, Actions)
- **Execution Context**: Runtime state including variables, console output, and error information

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can create a workflow with at least 5 blocks in under 3 minutes
- **SC-002**: Users can successfully nest blocks 3 levels deep without confusion
- **SC-003**: 90% of users can locate and add a specific block type on first attempt using the sidebar search
- **SC-004**: Workflow execution completes and displays results within 2 seconds for workflows with up to 20 blocks
- **SC-005**: Users can undo/redo at least 10 consecutive actions without data loss
- **SC-006**: The editor remains responsive (no visible lag) with workflows containing up to 50 blocks
