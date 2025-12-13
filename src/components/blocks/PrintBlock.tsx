import type { PrintBlock as PrintBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';

interface PrintBlockProps {
  block: PrintBlockType;
}

export function PrintBlock({ block }: PrintBlockProps) {
  const { updateBlock } = useWorkflow();

  return (
    <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
      <span>Print</span>
      <input
        type="text"
        value={block.message}
        onChange={(e) => updateBlock(block.id, { message: e.target.value })}
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0.5 text-xs font-mono focus:ring-1 focus:ring-orange-500"
        data-testid={`block-${block.id}-message`}
      />
    </div>
  );
}
