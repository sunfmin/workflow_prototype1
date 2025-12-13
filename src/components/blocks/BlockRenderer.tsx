import type { Block } from '../../types/workflow';
import { BaseBlock } from './BaseBlock';
import { SetVariableBlock } from './SetVariableBlock';
import { PrintBlock } from './PrintBlock';
import { WaitBlock } from './WaitBlock';
import { IfElseBlock } from './IfElseBlock';
import { SwitchBlock } from './SwitchBlock';
import { ForEachBlock } from './ForEachBlock';
import { TryCatchBlock } from './TryCatchBlock';

interface BlockRendererProps {
  block: Block;
  onDropToZone?: (parentId: string) => void;
  isDragging?: boolean;
  onDragStart?: (blockId: string) => void;
  onDragEnd?: () => void;
}

export function BlockRenderer({ block, onDropToZone, isDragging, onDragStart, onDragEnd }: BlockRendererProps) {
  switch (block.type) {
    case 'set-variable':
      return (
        <BaseBlock block={block} onDragStart={onDragStart} onDragEnd={onDragEnd}>
          <SetVariableBlock block={block} />
        </BaseBlock>
      );
    case 'print':
      return (
        <BaseBlock block={block} onDragStart={onDragStart} onDragEnd={onDragEnd}>
          <PrintBlock block={block} />
        </BaseBlock>
      );
    case 'wait':
      return (
        <BaseBlock block={block} onDragStart={onDragStart} onDragEnd={onDragEnd}>
          <WaitBlock block={block} />
        </BaseBlock>
      );
    case 'if-else':
      return <IfElseBlock block={block} onDropToZone={onDropToZone} isDragging={isDragging} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
    case 'switch':
      return <SwitchBlock block={block} onDropToZone={onDropToZone} isDragging={isDragging} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
    case 'for-each':
      return <ForEachBlock block={block} onDropToZone={onDropToZone} isDragging={isDragging} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
    case 'try-catch':
      return <TryCatchBlock block={block} onDropToZone={onDropToZone} isDragging={isDragging} onDragStart={onDragStart} onDragEnd={onDragEnd} />;
    default:
      return null;
  }
}
