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
}

export function BlockRenderer({ block }: BlockRendererProps) {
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
      return <IfElseBlock block={block} />;
    case 'switch':
      return <SwitchBlock block={block} />;
    case 'for-each':
      return <ForEachBlock block={block} />;
    case 'try-catch':
      return <TryCatchBlock block={block} />;
    default:
      return null;
  }
}
