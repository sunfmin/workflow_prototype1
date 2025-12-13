import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { BlockType } from '../types/workflow';
import type { ExecutionStatus } from '../types/execution';
import { useWorkflow } from '../context/WorkflowContext';
import { Sidebar } from '../components/sidebar/Sidebar';
import { Canvas } from '../components/canvas/Canvas';
import { Header } from '../components/header/Header';
import { Footer } from '../components/footer/Footer';
import { executeWorkflow } from '../lib/workflow-executor';

export default function WorkflowEditor() {
  const { id } = useParams<{ id: string }>();
  const { workflow, switchWorkflow, moveMode, enterAddMode, enterMoveMode, exitMoveMode, selectedBlockId } = useWorkflow();

  useEffect(() => {
    if (id && workflow.id !== id) {
      switchWorkflow(id);
    }
  }, [id, workflow.id, switchWorkflow]);
  
  const [executionStatus, setExecutionStatus] = useState<ExecutionStatus>('idle');
  const [activePanel, setActivePanel] = useState<'console' | 'variables' | 'problems' | null>(null);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  // Click sidebar block to enter add mode - user then clicks canvas to place
  const handleBlockClick = (type: BlockType) => {
    if (moveMode.active && moveMode.type === 'add' && moveMode.blockType === type) {
      // Clicking same block type again exits add mode
      exitMoveMode();
    } else {
      enterAddMode(type);
    }
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape cancels move mode
      if (e.key === 'Escape' && moveMode.active) {
        exitMoveMode();
        return;
      }
      
      // M key enters move mode for selected block
      if (e.key === 'm' || e.key === 'M') {
        // Don't trigger if typing in an input
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
          return;
        }
        if (selectedBlockId && !moveMode.active) {
          e.preventDefault();
          enterMoveMode(selectedBlockId);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveMode.active, exitMoveMode, selectedBlockId, enterMoveMode]);

  const handleRun = async () => {
    setExecutionStatus('running');
    setConsoleOutput([]);

    await executeWorkflow(workflow, (update) => {
      if (update.status) {
        setExecutionStatus(update.status);
      }
      if (update.consoleOutput) {
        setConsoleOutput(update.consoleOutput.map((entry) => entry.message));
      }
    });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-primary dark:text-white h-screen flex overflow-hidden selection:bg-neutral-200 dark:selection:bg-neutral-700">
      <Sidebar 
        onBlockClick={handleBlockClick} 
        selectedBlockType={moveMode.active && moveMode.type === 'add' ? moveMode.blockType : null} 
      />
      <div className="flex-1 flex flex-col min-w-0 bg-[#f7f7f7] dark:bg-[#141414] relative">
        <Header onRun={handleRun} isRunning={executionStatus === 'running'} />
        <Canvas />
        {activePanel === 'console' && consoleOutput.length > 0 && (
          <div className="h-32 bg-white dark:bg-[#1e1e1e] border-t border-neutral-200 dark:border-neutral-800 p-4 overflow-auto">
            <div className="font-mono text-xs space-y-1">
              {consoleOutput.map((line, i) => (
                <div key={i} className="text-neutral-600 dark:text-neutral-400">{line}</div>
              ))}
            </div>
          </div>
        )}
        <Footer
          status={executionStatus}
          activePanel={activePanel}
          onPanelChange={setActivePanel}
          problemCount={0}
        />
      </div>
    </div>
  );
}
