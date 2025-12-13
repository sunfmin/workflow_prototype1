import { useState } from 'react';

interface DropZoneProps {
  parentId: string;
  onDrop: (parentId: string) => void;
  label?: string;
  isVisible?: boolean;
}

export function DropZone({ parentId, onDrop, label = 'Drop block here', isVisible = true }: DropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    onDrop(parentId);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid={`drop-zone-${parentId}`}
      data-drop-zone={parentId}
      className={`border-2 border-dashed rounded-lg py-2 px-3 text-center text-xs transition-all ${
        isDragOver
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-neutral-300/50 dark:border-neutral-700/50 text-neutral-400/70 hover:border-neutral-400 dark:hover:border-neutral-600'
      }`}
    >
      <span className="material-symbols-outlined text-[14px] mr-1 align-middle">add</span>
      {label}
    </div>
  );
}
