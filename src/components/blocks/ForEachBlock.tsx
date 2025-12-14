import type { ForEachBlock as ForEachBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';
import { ControlBlockWrapper } from './ControlBlockWrapper';

interface ForEachBlockProps {
  block: ForEachBlockType;
}

export function ForEachBlock({ block }: ForEachBlockProps) {
  const { updateBlock } = useWorkflow();

  const header = (
    <>
      <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[20px]">repeat</span>
      <div className="flex items-center gap-2 text-sm font-medium">
        <span className="text-purple-600 dark:text-purple-400 font-bold">For Each</span>
        <span className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0 h-5 flex items-center rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700 text-purple-700 dark:text-purple-300">
          {block.itemVariable}
        </span>
        <span className="text-primary dark:text-white">in</span>
        <input
          type="text"
          value={block.listExpression}
          onChange={(e) => updateBlock(block.id, { listExpression: e.target.value })}
          onClick={(e) => e.stopPropagation()}
          className="w-24 bg-neutral-100 dark:bg-neutral-800 border-none rounded px-2 py-0 h-5 text-xs font-mono text-center focus:ring-1 focus:ring-purple-500"
        />
      </div>
    </>
  );

  const collapsedHeader = (
    <>
      <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[20px]">repeat</span>
      <span className="font-bold text-purple-600 dark:text-purple-400">For Each</span>
      <span className="text-neutral-500">(collapsed)</span>
    </>
  );

  return (
    <ControlBlockWrapper
      blockId={block.id}
      collapsed={block.collapsed}
      hoverBorderClassName="hover:border-purple-400 dark:hover:border-purple-500"
      header={header}
      collapsedHeader={collapsedHeader}
    >
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
        <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="body" position={0} />
        {block.blocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="body" position={index + 1} />
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400">
        End For Each
      </div>
    </ControlBlockWrapper>
  );
}
