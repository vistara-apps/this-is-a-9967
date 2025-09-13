import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  PanelLeftOpen, 
  PanelRightOpen, 
  Play, 
  Share2, 
  Users, 
  MessageCircle,
  Sparkles,
  MoreVertical
} from 'lucide-react';
import { useCollaboration } from '../context/CollaborationContext';

export const Header = ({ 
  currentProject, 
  onToggleSidebar, 
  onToggleInspector,
  sidebarOpen,
  inspectorOpen 
}) => {
  const { collaborators } = useCollaboration();
  const [showShareMenu, setShowShareMenu] = useState(false);

  const onlineCollaborators = collaborators.filter(c => c.isOnline);

  return (
    <header className="h-14 bg-surface border-b border-gray-200 flex items-center justify-between px-4 relative z-50">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="btn-ghost p-2"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="font-semibold text-lg hidden sm:inline">ProtoFlow</span>
        </div>

        {currentProject && (
          <>
            <div className="hidden sm:block w-px h-6 bg-gray-300" />
            <span className="text-text-secondary text-sm hidden sm:inline truncate max-w-40">
              {currentProject.projectName}
            </span>
          </>
        )}
      </div>

      {/* Center Section - Tools */}
      {currentProject && (
        <div className="hidden md:flex items-center gap-2">
          <button className="btn-ghost flex items-center gap-2">
            <Play size={16} />
            <span className="hidden lg:inline">Preview</span>
          </button>
          <button className="btn-ghost flex items-center gap-2">
            <Sparkles size={16} />
            <span className="hidden lg:inline">AI Layout</span>
          </button>
          <button className="btn-ghost flex items-center gap-2">
            <MessageCircle size={16} />
            <span className="hidden lg:inline">Comments</span>
          </button>
        </div>
      )}

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {currentProject && (
          <>
            {/* Collaborators */}
            <div className="hidden sm:flex items-center -space-x-2 mr-2">
              {onlineCollaborators.slice(0, 3).map((collaborator, index) => (
                <div
                  key={collaborator.userId}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 border-2 border-surface flex items-center justify-center text-white text-xs font-medium"
                  title={collaborator.name}
                  style={{ zIndex: 10 - index }}
                >
                  {collaborator.name.charAt(0)}
                </div>
              ))}
              {onlineCollaborators.length > 3 && (
                <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-surface flex items-center justify-center text-gray-600 text-xs font-medium">
                  +{onlineCollaborators.length - 3}
                </div>
              )}
            </div>

            {/* Share Menu */}
            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="btn-primary flex items-center gap-2"
              >
                <Share2 size={16} />
                <span className="hidden sm:inline">Share</span>
              </button>
              
              {showShareMenu && (
                <div className="absolute right-0 top-12 w-64 bg-surface rounded-lg shadow-card border border-gray-200 p-4 animate-slide-up">
                  <h3 className="font-medium mb-3">Share Project</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-text-secondary">Invite by email</label>
                      <input 
                        type="email" 
                        placeholder="colleague@company.com"
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-primary text-sm flex-1">Send Invite</button>
                      <button className="btn-secondary text-sm flex-1">Copy Link</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* Mobile menu */}
        <button className="btn-ghost p-2 md:hidden">
          <MoreVertical size={20} />
        </button>

        {/* Inspector toggle */}
        {currentProject && (
          <button
            onClick={onToggleInspector}
            className="btn-ghost p-2 hidden lg:block"
            aria-label="Toggle inspector"
          >
            <PanelRightOpen size={20} />
          </button>
        )}
      </div>

      {/* Mobile overlay for share menu */}
      {showShareMenu && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-40 md:hidden"
          onClick={() => setShowShareMenu(false)}
        />
      )}
    </header>
  );
};