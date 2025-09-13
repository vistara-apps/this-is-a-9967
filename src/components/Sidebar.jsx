import React, { useState } from 'react';
import { 
  Plus, 
  Folder, 
  Search, 
  MoreHorizontal, 
  FileText,
  Clock,
  X
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';

export const Sidebar = ({ currentProject, onProjectSelect, onClose }) => {
  const { projects, createProject } = useProject();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const filteredProjects = projects.filter(project =>
    project.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      const project = createProject(newProjectName.trim());
      onProjectSelect(project);
      setNewProjectName('');
      setShowNewProject(false);
    }
  };

  return (
    <aside className="w-80 bg-surface border-r border-gray-200 flex flex-col h-full lg:relative absolute lg:translate-x-0 translate-x-0 z-40 lg:z-auto">
      {/* Mobile close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 btn-ghost p-1 lg:hidden"
      >
        <X size={16} />
      </button>

      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">Projects</h2>
          <button
            onClick={() => setShowNewProject(true)}
            className="btn-ghost p-2"
            title="New Project"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
        </div>
      </div>

      {/* New Project Form */}
      {showNewProject && (
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Project name"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              autoFocus
              onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
            />
            <div className="flex gap-2">
              <button
                onClick={handleCreateProject}
                className="btn-primary text-sm flex-1"
                disabled={!newProjectName.trim()}
              >
                Create
              </button>
              <button
                onClick={() => {
                  setShowNewProject(false);
                  setNewProjectName('');
                }}
                className="btn-secondary text-sm flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Projects List */}
      <div className="flex-1 overflow-auto">
        <div className="p-2">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <Folder size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">No projects found</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredProjects.map((project) => (
                <div
                  key={project.projectId}
                  onClick={() => onProjectSelect(project)}
                  className={`p-3 rounded-md cursor-pointer group hover:bg-gray-50 transition-colors ${
                    currentProject?.projectId === project.projectId 
                      ? 'bg-primary bg-opacity-10 border border-primary border-opacity-20' 
                      : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText size={16} className="text-text-secondary flex-shrink-0" />
                        <h3 className="font-medium text-sm truncate">
                          {project.projectName}
                        </h3>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-text-secondary">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {new Date(project.updatedAt).toLocaleDateString()}
                        </span>
                        <span>{project.artboards.length} artboard{project.artboards.length !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                    <button className="btn-ghost p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-text-secondary space-y-1">
          <div className="flex justify-between">
            <span>Storage used:</span>
            <span>2.4 GB / 10 GB</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div className="bg-primary h-1 rounded-full" style={{ width: '24%' }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
};