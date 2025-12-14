import type { IfElseBlock as IfElseBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';
import { ControlBlockWrapper } from './ControlBlockWrapper';

interface IfElseBlockProps {
  block: IfElseBlockType;
}

export function IfElseBlock({ block }: IfElseBlockProps) {
  const { updateBlock } = useWorkflow();

  const header = (
    <>
      <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">alt_route</span>
      <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
        <span className="font-bold text-blue-600 dark:text-blue-400">If</span>
        <input
          type="text"
          value={block.condition}
          onChange={(e) => updateBlock(block.id, { condition: e.target.value })}
          onClick={(e) => e.stopPropagation()}
          className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0 h-5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700"
          data-testid={`block-${block.id}-condition`}
        />
      </div>
    </>
  );

  const collapsedHeader = (
    <>
      <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[20px]">alt_route</span>
      <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
        <span className="font-bold text-blue-600 dark:text-blue-400">If</span>
        <span className="text-neutral-500">(collapsed)</span>
      </div>
    </>
  );

  return (
    <ControlBlockWrapper
      blockId={block.id}
      collapsed={block.collapsed}
      hoverBorderClassName="hover:border-blue-400 dark:hover:border-blue-500"
      header={header}
      collapsedHeader={collapsedHeader}
    >
      {/* Then branch */}
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
        <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="then" position={0} />
        {block.thenBlocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="then" position={index + 1} />
          </div>
        ))}
      </div>

      {/* Else separator */}
      {block.hasElse && (
        <>
          <div className="group/else bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 p-2 px-3 flex items-center justify-between">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Else</span>
            <button
              onClick={() => updateBlock(block.id, { hasElse: false, elseBlocks: [] })}
              className="opacity-0 group-hover/else:opacity-100 flex items-center justify-center w-6 h-4 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-opacity"
              title="Remove Else Block"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>

          {/* Else branch */}
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
            <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section="else" position={0} />
            {block.elseBlocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section="else" position={index + 1} />
              </div>
            ))}
          </div>
        </>
      )}

      {/* End If */}
      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400 flex items-center justify-between">
        <span>End If</span>
        {!block.hasElse && (
          <button
            onClick={() => updateBlock(block.id, { hasElse: true })}
            className="text-blue-500 hover:text-blue-600 text-xs"
          >
            + Add Else
          </button>
        )}
      </div>
    </ControlBlockWrapper>
  );
}
