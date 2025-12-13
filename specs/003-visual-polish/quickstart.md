# Quickstart: Visual Polish for Workflow Editor

## Test Scenarios

### US1: Unified Guide Line Alignment

**US1-AS1: Single guide line per control block**
1. Open workflow editor with an If/Else block
2. Verify only one vertical guide line appears inside the block
3. The guide line should align with the control block's left edge

**US1-AS2: Nested control blocks**
1. Add an If/Else block inside another If/Else block
2. Verify each nesting level has a single guide line
3. Guide lines should be at appropriate indentation levels

### US2: Collapsible Control Block Indicators

**US2-AS1: Expanded control block shows minus**
1. View an expanded If/Else block
2. Verify the guide line indicator shows "-" or collapse icon

**US2-AS2: Collapsed control block shows plus**
1. Collapse an If/Else block
2. Verify the guide line indicator shows "+" or expand icon

**US2-AS3: Click indicator toggles collapse**
1. Click the +/- indicator on a control block
2. Verify the block toggles between collapsed and expanded

**US2-AS4: Action blocks have simple dots**
1. View a Set Variable or Print block
2. Verify the guide line indicator is a simple dot (not clickable)

### US3: Seamless Move Mode Insertion Zones

**US3-AS1: Move mode preserves spacing**
1. Note the spacing between blocks
2. Enter move mode (click sidebar block or press M on selected block)
3. Verify block spacing remains unchanged

**US3-AS2: Insertion indicator on guide line**
1. Enter move mode
2. Hover over an insertion zone
3. Verify the left dot of the insertion indicator is on the guide line

**US3-AS3: Distinct insertion indicator color**
1. Enter move mode and hover over insertion zone
2. Verify the insertion indicator dot is blue (distinct from gray dots)

### US4: Consistent Block Header Heights

**US4-AS1: Control and action block headers match**
1. View an If/Else block next to a Set Variable block
2. Verify their header heights are identical

**US4-AS2: Consistent padding across blocks**
1. View various block types
2. Verify vertical padding and content alignment are consistent

### US5: Polished Branch Headers

**US5-AS1: Delete button hidden by default**
1. View an If/Else block with Else branch
2. Verify the Else header delete button is not visible

**US5-AS2: Delete button visible on hover**
1. Hover over the Else branch header
2. Verify the delete button becomes visible

**US5-AS3: Branch headers match End block styling**
1. Compare Else header to "End If" footer
2. Verify same height and background color

**US5-AS4: No divider line in branch headers**
1. View Else, Case, and Default headers
2. Verify there is no horizontal divider line inside

## Manual Verification Checklist

- [ ] Guide lines inside control blocks align with left edge
- [ ] No double/parallel guide lines visible
- [ ] +/- indicators work for all control block types
- [ ] Action blocks have non-clickable dot indicators
- [ ] Move mode doesn't shift block positions
- [ ] Insertion indicator dot is on the guide line
- [ ] All block headers have consistent height
- [ ] Branch header delete buttons are hover-only
- [ ] Branch headers have same styling as End blocks
