import type { BlockType } from '../../types/workflow';
import { BlockItem } from './BlockItem';

interface BlockCategoryProps {
  name: string;
  color: string;
  blocks: BlockType[];
  onBlockClick: (type: BlockType) => void;
  selectedBlockType?: BlockType | null;
}

const dotColors: Record<string, string> = {
  blue: 'bg-blue-500',
  emerald: 'bg-emerald-500',
  orange: 'bg-orange-500',
};

export function BlockCategory({ name, color, blocks, onBlockClick, selectedBlockType }: BlockCategoryProps) {
  return (
    <div>
      <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-3 px-1 flex items-center gap-2">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[color] || 'bg-blue-500'}`}></span>
        {name}
      </h3>
      <div className="space-y-2">
        {blocks.map((type) => (
          <BlockItem key={type} type={type} onClick={onBlockClick} isSelected={selectedBlockType === type} />
        ))}
      </div>
    </div>
  );
}
