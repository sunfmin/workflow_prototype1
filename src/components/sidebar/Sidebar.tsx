import { useState } from 'react';
import type { BlockType } from '../../types/workflow';
import { BLOCK_CATEGORIES } from '../../lib/block-definitions';
import { SearchInput } from './SearchInput';
import { BlockCategory } from './BlockCategory';

interface SidebarProps {
  onBlockClick: (type: BlockType) => void;
  selectedBlockType?: BlockType | null;
}

export function Sidebar({ onBlockClick, selectedBlockType }: SidebarProps) {
  const [search, setSearch] = useState('');

  const filteredCategories = BLOCK_CATEGORIES.map((category) => ({
    ...category,
    blocks: category.blocks.filter((type) => {
      if (!search) return true;
      const name = type.replace(/-/g, ' ').toLowerCase();
      return name.includes(search.toLowerCase());
    }),
  })).filter((category) => category.blocks.length > 0);

  return (
    <aside className="w-72 bg-white dark:bg-[#1e1e1e] border-r border-neutral-200 dark:border-neutral-800 flex flex-col z-30 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
        <h2 className="font-bold text-sm text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">Blocks</h2>
      </div>
      <div className="p-4 flex-1 overflow-hidden flex flex-col">
        <SearchInput value={search} onChange={setSearch} />
        <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar flex-1" data-testid="block-categories">
          {filteredCategories.map((category) => (
            <BlockCategory
              key={category.id}
              name={category.name}
              color={category.color}
              blocks={category.blocks}
              onBlockClick={onBlockClick}
              selectedBlockType={selectedBlockType}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
