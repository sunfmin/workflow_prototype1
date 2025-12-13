import { useState } from 'react';

interface DropZoneProps {
  parentId: string;
  onDrop: (parentId: string) => void;
  label?: string;
}

export function DropZone({ parentId, onDrop, label = 'Drop block here' }: DropZoneProps) {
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

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid={`drop-zone-${parentId}`}
      data-drop-zone={parentId}
      className={`border-2 border-dashed rounded-lg py-3 px-4 text-center text-sm transition-all ${
        isDragOver
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-neutral-300 dark:border-neutral-600 text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-500'
      }`}
    >
      <span className="material-symbols-outlined text-[16px] mr-1 align-middle">add_circle</span>
      {label}
    </div>
  );
}
