import type { WaitBlock as WaitBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';

interface WaitBlockProps {
  block: WaitBlockType;
}

export function WaitBlock({ block }: WaitBlockProps) {
  const { updateBlock } = useWorkflow();

  return (
    <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
      <span>Wait</span>
      <input
        type="number"
        step="0.1"
        min="0"
        value={block.duration}
        onChange={(e) => updateBlock(block.id, { duration: parseFloat(e.target.value) || 0 })}
        onClick={(e) => e.stopPropagation()}
        className="w-12 bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0.5 text-xs font-mono text-center focus:ring-1 focus:ring-blue-500"
        data-testid={`block-${block.id}-duration`}
      />
      <span>seconds</span>
    </div>
  );
}
