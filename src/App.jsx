import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { InspectorPanel } from './components/InspectorPanel';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ProjectProvider } from './context/ProjectContext';
import { CollaborationProvider } from './context/CollaborationContext';

function App() {
  const [currentProject, setCurrentProject] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);

  // Handle responsive sidebar behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
        setInspectorOpen(false);
      } else {
        setSidebarOpen(true);
        setInspectorOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <ProjectProvider>
      <CollaborationProvider>
        <div className="h-screen flex flex-col bg-bg">
          <Header 
            currentProject={currentProject}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onToggleInspector={() => setInspectorOpen(!inspectorOpen)}
            sidebarOpen={sidebarOpen}
            inspectorOpen={inspectorOpen}
          />
          
          <div className="flex-1 flex overflow-hidden">
            {sidebarOpen && (
              <Sidebar 
                currentProject={currentProject}
                onProjectSelect={setCurrentProject}
                onClose={() => setSidebarOpen(false)}
              />
            )}
            
            <main className="flex-1 flex">
              {currentProject ? (
                <>
                  <div className="flex-1">
                    <Canvas project={currentProject} />
                  </div>
                  {inspectorOpen && (
                    <InspectorPanel 
                      project={currentProject}
                      onClose={() => setInspectorOpen(false)}
                    />
                  )}
                </>
              ) : (
                <WelcomeScreen onProjectCreate={setCurrentProject} />
              )}
            </main>
          </div>
        </div>
      </CollaborationProvider>
    </ProjectProvider>
  );
}

export default App;