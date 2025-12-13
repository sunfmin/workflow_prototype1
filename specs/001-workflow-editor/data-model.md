# Data Model: Visual Workflow Editor

**Feature**: 001-workflow-editor  
**Date**: 2024-12-13

## Entities

### Workflow

The root entity representing a complete workflow.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier (UUID) |
| name | string | User-editable workflow name |
| blocks | Block[] | Ordered list of top-level blocks |
| createdAt | string | ISO timestamp of creation |
| updatedAt | string | ISO timestamp of last modification |

**Validation Rules**:
- `name` must be non-empty, max 100 characters
- `blocks` can be empty (new workflow)
- `id` must be unique across all workflows

**localStorage Key**: `workflow_editor_workflows`

---

### Block

A single unit of workflow logic. Uses discriminated union pattern based on `type`.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier (UUID) |
| type | BlockType | Discriminator for block variant |
| collapsed | boolean | Whether nested content is hidden |
| ...params | varies | Type-specific parameters |

**Block Types and Parameters**:

#### SetVariable
| Field | Type | Description |
|-------|------|-------------|
| variableName | string | Name of variable to set |
| value | string | Value expression |

#### IfElse
| Field | Type | Description |
|-------|------|-------------|
| condition | string | Condition expression |
| thenBlocks | Block[] | Blocks to execute if true |
| elseBlocks | Block[] | Blocks to execute if false (optional) |
| hasElse | boolean | Whether else branch exists |

#### Switch
| Field | Type | Description |
|-------|------|-------------|
| variable | string | Variable to switch on |
| cases | SwitchCase[] | List of case branches |
| defaultBlocks | Block[] | Default case blocks |
| hasDefault | boolean | Whether default exists |

#### SwitchCase
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| value | string | Case match value |
| blocks | Block[] | Blocks for this case |

#### ForEach
| Field | Type | Description |
|-------|------|-------------|
| itemVariable | string | Loop variable name |
| listExpression | string | Expression returning list |
| blocks | Block[] | Loop body blocks |

#### TryCatch
| Field | Type | Description |
|-------|------|-------------|
| tryBlocks | Block[] | Blocks to try |
| catchBlocks | Block[] | Error handler blocks |

#### Print
| Field | Type | Description |
|-------|------|-------------|
| message | string | Message to print (can include variables) |

#### Wait
| Field | Type | Description |
|-------|------|-------------|
| duration | number | Seconds to wait |

---

### ExecutionContext

Runtime state during workflow execution.

| Field | Type | Description |
|-------|------|-------------|
| status | 'idle' \| 'running' \| 'error' \| 'complete' | Current execution state |
| variables | Record<string, any> | Variable store |
| consoleOutput | ConsoleEntry[] | Console log entries |
| currentBlockId | string \| null | Currently executing block |
| error | string \| null | Error message if failed |

---

### ConsoleEntry

A single console output entry.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| timestamp | string | ISO timestamp |
| message | string | Output message |
| type | 'log' \| 'error' | Entry type |

---

### ActionHistory

For undo/redo functionality.

| Field | Type | Description |
|-------|------|-------------|
| past | WorkflowState[] | Previous states (max 50) |
| present | WorkflowState | Current state |
| future | WorkflowState[] | Redo states |

---

## State Transitions

### Workflow Lifecycle
```
[New] → [Editing] → [Saved]
              ↓
         [Running] → [Complete]
              ↓
          [Error]
```

### Block Operations
- **Add**: Insert block at position, push to history
- **Delete**: Remove block and children, push to history
- **Update**: Modify parameters, push to history
- **Move**: Change position/parent, push to history
- **Collapse/Expand**: Toggle visibility (no history)

### Execution States
```
idle → running → complete
         ↓
       error
```

---

## Relationships

```
Workflow (1) ──────< Block (many)
                        │
                        ├── IfElse ──< Block (thenBlocks)
                        │           ──< Block (elseBlocks)
                        │
                        ├── Switch ──< SwitchCase ──< Block
                        │          ──< Block (defaultBlocks)
                        │
                        ├── ForEach ──< Block (body)
                        │
                        └── TryCatch ──< Block (try)
                                     ──< Block (catch)
```

---

## localStorage Schema

```typescript
// Key: workflow_editor_workflows
{
  workflows: Workflow[]
}

// Key: workflow_editor_current
{
  workflowId: string | null
}

// Key: workflow_editor_settings
{
  theme: 'light' | 'dark'
}
```
