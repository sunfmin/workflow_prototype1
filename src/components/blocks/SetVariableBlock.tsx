import type { SetVariableBlock as SetVariableBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';

interface SetVariableBlockProps {
  block: SetVariableBlockType;
}

export function SetVariableBlock({ block }: SetVariableBlockProps) {
  const { updateBlock } = useWorkflow();

  return (
    <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
      <span>Set</span>
      <span className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700 text-emerald-700 dark:text-emerald-300">
        {block.variableName}
      </span>
      <span>to</span>
      <input
        type="text"
        value={block.value}
        onChange={(e) => updateBlock(block.id, { value: e.target.value })}
        onClick={(e) => e.stopPropagation()}
        className="w-20 bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0.5 text-xs font-mono text-center focus:ring-1 focus:ring-emerald-500"
        data-testid={`block-${block.id}-value`}
      />
    </div>
  );
}
