# Feature Specification: Visual Polish for Workflow Editor

**Feature Branch**: `003-visual-polish`  
**Created**: 2025-12-13  
**Status**: Draft  
**Input**: User description: "Visual polish for workflow editor: guide lines alignment, control block headers, insertion zones, and hover states"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Unified Guide Line Alignment (Priority: P1)

As a user viewing the workflow canvas, I want the vertical guide lines inside control blocks to align with the control block's left edge, so that the visual hierarchy is cleaner without redundant parallel lines.

**Why this priority**: This is the most visually impactful change - removing visual clutter improves readability and makes the workflow structure easier to understand at a glance.

**Independent Test**: Open a workflow with nested control blocks (If/Else, Switch, ForEach, TryCatch) and verify that only one vertical guide line appears, aligned with the control block's left edge.

**Acceptance Scenarios**:

1. **US1-AS1**: **Given** a control block (If/Else, Switch, ForEach, or TryCatch) on the canvas, **When** I view the block, **Then** the vertical guide line inside the block aligns with the control block's left edge (no double lines).
2. **US1-AS2**: **Given** nested control blocks, **When** I view the structure, **Then** each nesting level has a single guide line at the appropriate indentation level.

---

### User Story 2 - Collapsible Control Block Indicators (Priority: P1)

As a user, I want the dot on the guide line for control blocks to be a +/- toggle button that folds/unfolds the control block, while normal action blocks retain a simple dot indicator.

**Why this priority**: This provides essential functionality for managing complex workflows - users need to collapse/expand control blocks to focus on relevant sections.

**Independent Test**: Click the +/- indicator on a control block and verify it toggles between collapsed and expanded states.

**Acceptance Scenarios**:

1. **US2-AS1**: **Given** an expanded control block, **When** I view the guide line indicator, **Then** it displays a "-" symbol (or collapse icon).
2. **US2-AS2**: **Given** a collapsed control block, **When** I view the guide line indicator, **Then** it displays a "+" symbol (or expand icon).
3. **US2-AS3**: **Given** a control block, **When** I click the +/- indicator, **Then** the block toggles between collapsed and expanded states.
4. **US2-AS4**: **Given** a normal action block (Set Variable, Print, Wait), **When** I view the guide line indicator, **Then** it displays a simple dot (not clickable for collapse).

---

### User Story 3 - Seamless Move Mode Insertion Zones (Priority: P1)

As a user in move mode, I want the insertion zones to appear between blocks without changing the padding/spacing, with the insertion indicator's left marker positioned on the guide line like other dots but with a distinct color.

**Why this priority**: Move mode should feel seamless and not disrupt the visual layout - this maintains user orientation during block repositioning.

**Independent Test**: Enter move mode and verify that block spacing remains unchanged, and the insertion indicator's left dot appears on the guide line with a distinct color.

**Acceptance Scenarios**:

1. **US3-AS1**: **Given** the canvas with multiple blocks, **When** I enter move mode, **Then** the vertical spacing between blocks remains unchanged.
2. **US3-AS2**: **Given** move mode is active, **When** I hover over an insertion zone, **Then** the insertion indicator appears with its left dot positioned on the guide line.
3. **US3-AS3**: **Given** move mode is active, **When** I view the insertion indicator's left dot, **Then** it has a distinct color (e.g., blue) different from the regular guide line dots.

---

### User Story 4 - Consistent Block Header Heights (Priority: P2)

As a user, I want all control block headers to have the same height as normal action blocks, so the visual rhythm of the workflow is consistent.

**Why this priority**: Visual consistency improves scannability and professional appearance, but is less critical than functional improvements.

**Independent Test**: Compare the header height of control blocks (If/Else, Switch, ForEach, TryCatch) with action blocks (Set Variable, Print) and verify they are identical.

**Acceptance Scenarios**:

1. **US4-AS1**: **Given** a control block header (If, Switch, For Each, Try), **When** I compare it to an action block, **Then** they have the same height.
2. **US4-AS2**: **Given** any block type, **When** I view its header, **Then** the vertical padding and content alignment are consistent across all block types.

---

### User Story 5 - Polished Branch Headers (Priority: P2)

As a user, I want the Else branch header, Switch case headers, and Default header to have hover-only delete buttons, consistent height with End blocks, matching background color, and no internal divider line.

**Why this priority**: These refinements reduce visual noise and create a more polished, professional interface.

**Independent Test**: View an If/Else block with Else branch, hover over the Else header, and verify the delete button appears only on hover with consistent styling.

**Acceptance Scenarios**:

1. **US5-AS1**: **Given** an Else branch header, **When** I view it without hovering, **Then** the delete button is hidden.
2. **US5-AS2**: **Given** an Else branch header, **When** I hover over it, **Then** the delete button becomes visible.
3. **US5-AS3**: **Given** branch headers (Else, Case, Default), **When** I compare them to End blocks (End If, End Switch), **Then** they have the same height and background color.
4. **US5-AS4**: **Given** branch headers, **When** I view them, **Then** there is no horizontal divider line inside the header.

---

### Edge Cases

- What happens when a control block is collapsed and the user enters move mode? (Insertion zones should not appear inside collapsed blocks)
- How does the +/- indicator behave when the control block is empty? (Should still be clickable)
- What happens to the insertion indicator when hovering near the edge of a block? (Should snap to the nearest valid insertion point)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Guide lines inside control blocks MUST align with the control block's left edge
- **FR-002**: Control blocks MUST display a +/- toggle indicator on the guide line that collapses/expands the block
- **FR-003**: Normal action blocks MUST display a simple dot indicator on the guide line (not clickable)
- **FR-004**: Move mode MUST NOT change the vertical spacing between blocks
- **FR-005**: Insertion zone indicators MUST position their left marker on the guide line
- **FR-006**: Insertion zone left markers MUST have a distinct color from regular guide line dots
- **FR-007**: Control block headers MUST have the same height as action block headers
- **FR-008**: Branch headers (Else, Case, Default) MUST show delete buttons only on hover
- **FR-009**: Branch headers MUST have the same height and background color as End blocks
- **FR-010**: Branch headers MUST NOT display internal horizontal divider lines

### Key Entities

- **Guide Line**: Vertical line indicating block hierarchy and nesting level
- **Block Indicator**: Dot or +/- symbol on the guide line representing a block
- **Insertion Zone**: Hoverable area between blocks where new blocks can be placed
- **Branch Header**: Section divider within control blocks (Else, Case, Default)
- **End Block**: Footer element of control blocks (End If, End Switch, End For Each, End Try)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All control blocks display a single guide line aligned with the left edge (no double lines)
- **SC-002**: 100% of control blocks have functional +/- collapse indicators
- **SC-003**: Move mode maintains exact same block spacing as normal mode
- **SC-004**: All block headers (control and action) have identical heights within 1px tolerance
- **SC-005**: Branch header delete buttons are invisible until hover (opacity: 0 → visible on hover)
- **SC-006**: Visual consistency verified across all 4 control block types (If/Else, Switch, ForEach, TryCatch)
