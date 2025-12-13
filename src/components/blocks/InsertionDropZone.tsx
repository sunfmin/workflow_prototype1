import { useState } from 'react';

interface InsertionDropZoneProps {
  position: number;
  parentId?: string;
  onMoveBlock: (blockId: string, targetParentId: string | undefined, position: number) => void;
  isDragging: boolean;
}

export function InsertionDropZone({ position, parentId, onMoveBlock, isDragging }: InsertionDropZoneProps) {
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
    
    const blockId = e.dataTransfer.getData('blockId');
    if (blockId) {
      onMoveBlock(blockId, parentId, position);
    }
  };

  if (!isDragging) {
    return null;
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid={`insertion-zone-${position}`}
      className={`ml-8 mr-4 rounded transition-all ${
        isDragOver
          ? 'h-10 my-1 bg-primary/20 border-2 border-dashed border-primary'
          : 'h-4 my-0.5 bg-primary/10 border-2 border-dashed border-primary/30'
      }`}
    />
  );
}
