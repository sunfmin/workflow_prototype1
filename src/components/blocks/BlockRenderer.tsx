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
}

export function BlockRenderer({ block, onDropToZone }: BlockRendererProps) {
  switch (block.type) {
    case 'set-variable':
      return (
        <BaseBlock block={block}>
          <SetVariableBlock block={block} />
        </BaseBlock>
      );
    case 'print':
      return (
        <BaseBlock block={block}>
          <PrintBlock block={block} />
        </BaseBlock>
      );
    case 'wait':
      return (
        <BaseBlock block={block}>
          <WaitBlock block={block} />
        </BaseBlock>
      );
    case 'if-else':
      return <IfElseBlock block={block} onDropToZone={onDropToZone} />;
    case 'switch':
      return <SwitchBlock block={block} onDropToZone={onDropToZone} />;
    case 'for-each':
      return <ForEachBlock block={block} onDropToZone={onDropToZone} />;
    case 'try-catch':
      return <TryCatchBlock block={block} onDropToZone={onDropToZone} />;
    default:
      return null;
  }
}
