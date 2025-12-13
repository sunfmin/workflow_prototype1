import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WorkflowProvider } from './context/WorkflowContext';
import WorkflowEditor from './pages/WorkflowEditor';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <WorkflowProvider>
        <Routes>
          <Route path="/" element={<WorkflowEditor />} />
        </Routes>
      </WorkflowProvider>
    </BrowserRouter>
  );
}

export default App;
