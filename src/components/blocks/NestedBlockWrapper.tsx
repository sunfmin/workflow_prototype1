import type { Block } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';

interface NestedBlockWrapperProps {
  block: Block;
  onDropToZone?: (parentId: string) => void;
  isDragging?: boolean;
  ringColor?: string;
}

const isControlBlock = (type: string) => {
  return ['if-else', 'switch', 'for-each', 'try-catch'].includes(type);
};

export function NestedBlockWrapper({ block, onDropToZone, isDragging, ringColor = 'ring-neutral-50 dark:ring-neutral-900' }: NestedBlockWrapperProps) {
  const { toggleCollapse } = useWorkflow();
  const isControl = isControlBlock(block.type);

  return (
    <div className="relative group/nested">
      <div className="absolute -left-4 top-4 w-4 connector-solid"></div>
      {isControl ? (
        <button
          onClick={() => toggleCollapse(block.id)}
          aria-label={block.collapsed ? 'Expand block' : 'Collapse block'}
          className={`absolute -left-4 top-4 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white dark:bg-[#252525] border-2 border-neutral-300 dark:border-neutral-600 text-neutral-500 dark:text-neutral-400 flex items-center justify-center hover:border-blue-500 hover:text-blue-500 dark:hover:border-blue-400 dark:hover:text-blue-400 z-20 shadow-sm transition-all`}
        >
          <span className="material-symbols-outlined text-[12px] font-bold">
            {block.collapsed ? 'add' : 'remove'}
          </span>
        </button>
      ) : (
        <div className={`absolute -left-4 top-4 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ${ringColor} z-10`}></div>
      )}
      <BlockRenderer block={block} onDropToZone={onDropToZone} isDragging={isDragging} />
    </div>
  );
}
