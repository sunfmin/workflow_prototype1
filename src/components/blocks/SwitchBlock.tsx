import type { SwitchBlock as SwitchBlockType } from '../../types/workflow';
import { useWorkflow } from '../../context/WorkflowContext';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';
import { ControlBlockWrapper } from './ControlBlockWrapper';
import { v4 as uuidv4 } from 'uuid';

interface SwitchBlockProps {
  block: SwitchBlockType;
}

export function SwitchBlock({ block }: SwitchBlockProps) {
  const { updateBlock } = useWorkflow();

  const addCase = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newCase = { id: uuidv4(), value: 'value', blocks: [] };
    updateBlock(block.id, { cases: [...block.cases, newCase] });
  };

  const removeCase = (caseId: string) => {
    updateBlock(block.id, { cases: block.cases.filter((c) => c.id !== caseId) });
  };

  const header = (
    <>
      <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[20px]">hub</span>
      <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
        <span className="font-bold text-amber-600 dark:text-amber-400">Switch</span>
        <span>on variable</span>
        <input
          type="text"
          value={block.variable}
          onChange={(e) => updateBlock(block.id, { variable: e.target.value })}
          onClick={(e) => e.stopPropagation()}
          className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0 h-5 rounded text-xs font-mono border border-neutral-200 dark:border-neutral-700"
        />
      </div>
    </>
  );

  const collapsedHeader = (
    <>
      <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[20px]">hub</span>
      <span className="font-bold text-amber-600 dark:text-amber-400">Switch</span>
      <span className="text-neutral-500">(collapsed)</span>
    </>
  );

  const headerActions = (
    <button onClick={addCase} className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 px-2 py-1 rounded transition-colors">
      <span className="material-symbols-outlined text-[16px]">add</span>
      <span>Case</span>
    </button>
  );

  return (
    <ControlBlockWrapper
      blockId={block.id}
      collapsed={block.collapsed}
      hoverBorderClassName="hover:border-amber-400 dark:hover:border-amber-500"
      headerZIndexClassName="z-20"
      header={header}
      collapsedHeader={collapsedHeader}
      headerActions={headerActions}
    >
      {/* Cases */}
      {block.cases.map((switchCase) => (
        <div key={switchCase.id} className="group/case">
          {/* Case separator - matching IfElse Else separator style */}
          <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 p-2 px-3 flex items-center justify-between">
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Case "{switchCase.value}"</span>
            <button
              onClick={() => removeCase(switchCase.id)}
              className="opacity-0 group-hover/case:opacity-100 flex items-center justify-center w-6 h-4 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-opacity"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
            <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section={`case:${switchCase.id}`} position={0} />
            {switchCase.blocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section={`case:${switchCase.id}`} position={index + 1} />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Default case */}
      {block.hasDefault && (
        <div className="group/default">
          {/* Default separator - matching IfElse Else separator style */}
          <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 p-2 px-3 flex items-center justify-between">
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Default</span>
            <button
              onClick={() => updateBlock(block.id, { hasDefault: false, defaultBlocks: [] })}
              className="opacity-0 group-hover/default:opacity-100 flex items-center justify-center w-6 h-4 rounded hover:bg-rose-100 dark:hover:bg-rose-900/30 text-neutral-400 hover:text-rose-600 transition-opacity"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
            </button>
          </div>
          <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
            <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
            <NestedInsertionZone parentId={block.id} section="default" position={0} />
            {block.defaultBlocks.map((childBlock, index) => (
              <div key={childBlock.id} className="relative">
                <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
                <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
                <BlockRenderer block={childBlock} />
                <NestedInsertionZone parentId={block.id} section="default" position={index + 1} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400 flex items-center justify-between">
        <span>End Switch</span>
        {!block.hasDefault && (
          <button onClick={() => updateBlock(block.id, { hasDefault: true })} className="text-amber-500 hover:text-amber-600 text-xs">
            + Add Default
          </button>
        )}
      </div>
    </ControlBlockWrapper>
  );
}
