import React, { useState } from 'react';
import { 
  Plus, 
  FileText, 
  Users, 
  Zap, 
  MessageCircle, 
  Code,
  Play,
  Sparkles
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';

export const WelcomeScreen = ({ onProjectCreate }) => {
  const { createProject } = useProject();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [projectName, setProjectName] = useState('');

  const handleCreateProject = () => {
    if (projectName.trim()) {
      const project = createProject(projectName.trim());
      onProjectCreate(project);
      setProjectName('');
      setShowCreateForm(false);
    }
  };

  const features = [
    {
      icon: Users,
      title: 'Real-time Collaboration',
      description: 'Work together with your team in real-time with live cursors and instant updates.'
    },
    {
      icon: Play,
      title: 'Interactive Prototyping',
      description: 'Create clickable prototypes and test user flows before development.'
    },
    {
      icon: Sparkles,
      title: 'AI-Assisted Design',
      description: 'Let AI help with layout suggestions and design improvements.'
    },
    {
      icon: MessageCircle,
      title: 'Comments & Feedback',
      description: 'Leave contextual comments directly on design elements.'
    },
    {
      icon: Code,
      title: 'Developer Handoff',
      description: 'Generate CSS code and design specs for seamless development.'
    },
    {
      icon: Zap,
      title: 'Version Control',
      description: 'Track changes and manage different versions of your designs.'
    }
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-0">
      <div className="max-w-4xl w-full text-center">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-4">
            Design, Prototype, and Collaborate.
            <span className="block text-primary">Instantly.</span>
          </h1>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            ProtoFlow is a modern design and prototyping platform that brings teams together 
            to create amazing user experiences.
          </p>

          {/* Create Project Button */}
          {!showCreateForm ? (
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn-primary text-lg px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all inline-flex items-center gap-3"
            >
              <Plus size={24} />
              Create New Project
            </button>
          ) : (
            <div className="max-w-md mx-auto">
              <div className="bg-surface rounded-lg p-6 shadow-card">
                <h3 className="font-semibold mb-4">Create New Project</h3>
                <input
                  type="text"
                  placeholder="Enter project name..."
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  autoFocus
                  onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
                />
                <div className="flex gap-3">
                  <button
                    onClick={handleCreateProject}
                    className="btn-primary flex-1"
                    disabled={!projectName.trim()}
                  >
                    Create Project
                  </button>
                  <button
                    onClick={() => {
                      setShowCreateForm(false);
                      setProjectName('');
                    }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Start */}
        <div className="mt-16 bg-surface rounded-lg p-8 shadow-card">
          <h2 className="text-2xl font-semibold mb-6">Quick Start Guide</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-medium mb-1">Create a Project</h3>
                <p className="text-sm text-text-secondary">
                  Start by creating a new project and adding your first artboard.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-medium mb-1">Design Elements</h3>
                <p className="text-sm text-text-secondary">
                  Use the toolbar to add shapes, text, and images to your canvas.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-medium mb-1">Collaborate & Share</h3>
                <p className="text-sm text-text-secondary">
                  Invite team members to collaborate and get feedback in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};