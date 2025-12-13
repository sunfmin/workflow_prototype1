import { useState } from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import { InsertionIndicator } from '../canvas/InsertionIndicator';

interface NestedInsertionZoneProps {
  parentId: string;
  section: string;
  position: number;
}

export function NestedInsertionZone({ parentId, section, position }: NestedInsertionZoneProps) {
  const { moveMode, setHoveredPoint, confirmPlacement } = useWorkflow();
  const [isHovered, setIsHovered] = useState(false);

  if (!moveMode.active) return null;

  // Don't show insertion zone if we're moving a block into itself
  if (moveMode.type === 'move' && moveMode.blockId === parentId) return null;

  const handleMouseEnter = () => {
    setIsHovered(true);
    setHoveredPoint({
      id: `${parentId}-${section}-${position}`,
      parentId,
      section,
      position,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setHoveredPoint(null);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    confirmPlacement({
      id: `${parentId}-${section}-${position}`,
      parentId,
      section,
      position,
    });
  };

  return (
    <div
      className="h-4 flex items-center cursor-pointer hover:h-6 transition-all"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      data-testid={`insertion-zone-${parentId}-${section}-${position}`}
    >
      <InsertionIndicator visible={isHovered} />
    </div>
  );
}
