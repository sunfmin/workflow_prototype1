import type { TryCatchBlock as TryCatchBlockType } from '../../types/workflow';
import { BlockRenderer } from './BlockRenderer';
import { NestedInsertionZone } from './NestedInsertionZone';
import { ControlBlockWrapper } from './ControlBlockWrapper';

interface TryCatchBlockProps {
  block: TryCatchBlockType;
}

export function TryCatchBlock({ block }: TryCatchBlockProps) {
  const header = (
    <>
      <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-[20px]">bug_report</span>
      <div className="flex items-center gap-2 text-sm font-medium text-primary dark:text-white">
        <span className="font-bold text-rose-600 dark:text-rose-400">Try</span>
        <span className="text-neutral-500 font-normal ml-2 text-xs">Execute potentially unsafe code</span>
      </div>
    </>
  );

  const collapsedHeader = (
    <>
      <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 text-[20px]">bug_report</span>
      <span className="font-bold text-rose-600 dark:text-rose-400">Try</span>
      <span className="text-neutral-500">(collapsed)</span>
    </>
  );

  return (
    <ControlBlockWrapper
      blockId={block.id}
      collapsed={block.collapsed}
      hoverBorderClassName="hover:border-rose-400 dark:hover:border-rose-500"
      header={header}
      collapsedHeader={collapsedHeader}
    >
      {/* Try block */}
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
        <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="try" position={0} />
        {block.tryBlocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="try" position={index + 1} />
          </div>
        ))}
      </div>

      {/* Catch separator - matching IfElse Else separator style */}
      <div className="group/catch bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 p-2 px-3 flex items-center justify-between">
        <span className="text-xs font-bold text-rose-600 dark:text-rose-400">Catch</span>
      </div>

      {/* Catch block */}
      <div className="relative flex flex-col bg-neutral-50/80 dark:bg-neutral-900/40 border-x border-neutral-200 dark:border-neutral-700 pl-4 pr-4 py-3 gap-3">
        <div className="absolute left-0 top-0 bottom-0 indent-guide"></div>
        <NestedInsertionZone parentId={block.id} section="catch" position={0} />
        {block.catchBlocks.map((childBlock, index) => (
          <div key={childBlock.id} className="relative">
            <div className="absolute -left-4 top-6 w-4 connector-solid"></div>
            <div className="absolute -left-4 top-6 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-2 ring-neutral-50 dark:ring-neutral-900 z-10"></div>
            <BlockRenderer block={childBlock} />
            <NestedInsertionZone parentId={block.id} section="catch" position={index + 1} />
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#1e1e1e] border border-neutral-200 dark:border-neutral-700 rounded-b-lg p-2 px-3 text-xs font-bold text-neutral-400 flex items-center justify-between">
        <span>End Try</span>
      </div>
    </ControlBlockWrapper>
  );
}
