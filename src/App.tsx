import WorkflowCanvas from './components/canvas/WorkflowCanvas';
import Sidebar from './components/Sidebar'; 

function App() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">

      <div className="flex-grow relative h-full">
        <WorkflowCanvas />
      </div>
      
      <Sidebar />
    </div>
  );
}

export default App;