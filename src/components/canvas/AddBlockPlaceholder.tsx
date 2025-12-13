interface AddBlockPlaceholderProps {
  onDrop: () => void;
  onDragOver: (e: React.DragEvent) => void;
}

export function AddBlockPlaceholder({ onDrop, onDragOver }: AddBlockPlaceholderProps) {
  return (
    <div className="relative pl-20 mt-2">
      <div className="absolute left-8 top-0 h-6 w-0.5 bg-neutral-200 dark:bg-neutral-700 z-0"></div>
      <div className="absolute left-8 top-6 w-12 connector-h z-0 opacity-50"></div>
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        data-testid="add-block-placeholder"
        className="border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-lg h-12 w-full max-w-sm flex items-center justify-center bg-transparent text-neutral-400 text-sm font-medium hover:border-primary hover:text-primary transition-colors cursor-copy opacity-60 hover:opacity-100"
      >
        <span className="material-symbols-outlined text-[18px] mr-2">add_circle</span>
        Add next block
      </div>
    </div>
  );
}
