import type { BlockType } from '../../types/workflow';
import { BLOCK_DEFINITIONS } from '../../lib/block-definitions';

interface BlockItemProps {
  type: BlockType;
  onClick: (type: BlockType) => void;
  isSelected?: boolean;
}

const colorClasses: Record<string, { bg: string; text: string; darkBg: string; darkText: string }> = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-600', darkBg: 'dark:bg-blue-900/30', darkText: 'dark:text-blue-400' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600', darkBg: 'dark:bg-amber-900/30', darkText: 'dark:text-amber-400' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-600', darkBg: 'dark:bg-purple-900/30', darkText: 'dark:text-purple-400' },
  rose: { bg: 'bg-rose-100', text: 'text-rose-600', darkBg: 'dark:bg-rose-900/30', darkText: 'dark:text-rose-400' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', darkBg: 'dark:bg-emerald-900/30', darkText: 'dark:text-emerald-400' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600', darkBg: 'dark:bg-orange-900/30', darkText: 'dark:text-orange-400' },
};

export function BlockItem({ type, onClick, isSelected }: BlockItemProps) {
  const definition = BLOCK_DEFINITIONS[type];
  const colors = colorClasses[definition.color] || colorClasses.blue;

  return (
    <div
      onClick={() => onClick(type)}
      data-block-type={type}
      data-testid={`block-item-${type}`}
      className={`group flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer border transition-all ${
        isSelected 
          ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
          : 'border-transparent hover:border-neutral-200 dark:hover:border-neutral-700'
      }`}
    >
      <div className={`size-8 rounded ${colors.bg} ${colors.text} ${colors.darkBg} ${colors.darkText} flex items-center justify-center`}>
        <span className="material-symbols-outlined text-[18px]">{definition.icon}</span>
      </div>
      <span className="text-sm font-medium">{definition.name}</span>
    </div>
  );
}
