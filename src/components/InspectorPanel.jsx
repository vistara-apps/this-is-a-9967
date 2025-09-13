import React, { useState } from 'react';
import { 
  X, 
  Palette, 
  Type, 
  Move, 
  Square,
  Code,
  Layers,
  MessageCircle
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useCollaboration } from '../context/CollaborationContext';

export const InspectorPanel = ({ project, onClose }) => {
  const { selectedElement, updateElement, deleteElement } = useProject();
  const { comments } = useCollaboration();
  const [activeTab, setActiveTab] = useState('properties');

  const elementComments = selectedElement 
    ? comments.filter(c => c.elementId === selectedElement.elementId)
    : [];

  const handleStyleChange = (property, value) => {
    if (!selectedElement) return;
    
    updateElement(selectedElement.elementId, {
      styles: {
        ...selectedElement.styles,
        [property]: value
      }
    });
  };

  const handlePropertyChange = (property, value) => {
    if (!selectedElement) return;
    
    updateElement(selectedElement.elementId, {
      [property]: value
    });
  };

  const generateCSS = () => {
    if (!selectedElement) return '';
    
    const styles = selectedElement.styles;
    let css = `.element-${selectedElement.elementId} {\n`;
    css += `  width: ${selectedElement.width}px;\n`;
    css += `  height: ${selectedElement.height}px;\n`;
    
    if (styles.fill) css += `  background-color: ${styles.fill};\n`;
    if (styles.color) css += `  color: ${styles.color};\n`;
    if (styles.fontSize) css += `  font-size: ${styles.fontSize}px;\n`;
    if (styles.fontWeight) css += `  font-weight: ${styles.fontWeight};\n`;
    if (styles.borderRadius) css += `  border-radius: ${styles.borderRadius}px;\n`;
    
    css += '}';
    return css;
  };

  const tabs = [
    { id: 'properties', icon: Square, label: 'Properties' },
    { id: 'styles', icon: Palette, label: 'Styles' },
    { id: 'code', icon: Code, label: 'Code' },
    { id: 'comments', icon: MessageCircle, label: 'Comments' }
  ];

  return (
    <aside className="w-80 bg-surface border-l border-gray-200 flex flex-col h-full lg:relative absolute right-0 z-40">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Inspector</h2>
          <button
            onClick={onClose}
            className="btn-ghost p-1"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
              }`}
            >
              <tab.icon size={14} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {!selectedElement ? (
          <div className="text-center py-8 text-text-secondary">
            <Layers size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">Select an element to inspect</p>
          </div>
        ) : (
          <>
            {activeTab === 'properties' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-3">Position & Size</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-text-secondary mb-1">X</label>
                      <input
                        type="number"
                        value={Math.round(selectedElement.x)}
                        onChange={(e) => handlePropertyChange('x', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-text-secondary mb-1">Y</label>
                      <input
                        type="number"
                        value={Math.round(selectedElement.y)}
                        onChange={(e) => handlePropertyChange('y', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-text-secondary mb-1">Width</label>
                      <input
                        type="number"
                        value={Math.round(selectedElement.width)}
                        onChange={(e) => handlePropertyChange('width', parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-text-secondary mb-1">Height</label>
                      <input
                        type="number"
                        value={Math.round(selectedElement.height)}
                        onChange={(e) => handlePropertyChange('height', parseInt(e.target.value) || 1)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      />
                    </div>
                  </div>
                </div>

                {selectedElement.type === 'text' && (
                  <div>
                    <label className="block text-sm text-text-secondary mb-1">Content</label>
                    <textarea
                      value={selectedElement.content || ''}
                      onChange={(e) => handlePropertyChange('content', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
                      rows={3}
                    />
                  </div>
                )}

                <button
                  onClick={() => deleteElement(selectedElement.elementId)}
                  className="w-full btn-secondary text-red-600 hover:bg-red-50"
                >
                  Delete Element
                </button>
              </div>
            )}

            {activeTab === 'styles' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-3">Appearance</h3>
                  
                  {(selectedElement.type === 'rectangle' || selectedElement.type === 'circle') && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-text-secondary mb-1">Fill Color</label>
                        <input
                          type="color"
                          value={selectedElement.styles.fill || '#3B82F6'}
                          onChange={(e) => handleStyleChange('fill', e.target.value)}
                          className="w-full h-10 border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      {selectedElement.type === 'rectangle' && (
                        <div>
                          <label className="block text-sm text-text-secondary mb-1">Border Radius</label>
                          <input
                            type="range"
                            min="0"
                            max="50"
                            value={selectedElement.styles.borderRadius || 0}
                            onChange={(e) => handleStyleChange('borderRadius', parseInt(e.target.value))}
                            className="w-full"
                          />
                          <span className="text-sm text-text-secondary">{selectedElement.styles.borderRadius || 0}px</span>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedElement.type === 'text' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-text-secondary mb-1">Text Color</label>
                        <input
                          type="color"
                          value={selectedElement.styles.color || '#1F2937'}
                          onChange={(e) => handleStyleChange('color', e.target.value)}
                          className="w-full h-10 border border-gray-300 rounded-md"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-text-secondary mb-1">Font Size</label>
                        <input
                          type="range"
                          min="8"
                          max="72"
                          value={selectedElement.styles.fontSize || 16}
                          onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                          className="w-full"
                        />
                        <span className="text-sm text-text-secondary">{selectedElement.styles.fontSize || 16}px</span>
                      </div>
                      
                      <div>
                        <label className="block text-sm text-text-secondary mb-1">Font Weight</label>
                        <select
                          value={selectedElement.styles.fontWeight || 'normal'}
                          onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                        >
                          <option value="normal">Normal</option>
                          <option value="bold">Bold</option>
                          <option value="lighter">Light</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'code' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-3">CSS Code</h3>
                  <pre className="bg-gray-100 p-3 rounded-md text-sm overflow-x-auto">
                    <code>{generateCSS()}</code>
                  </pre>
                  <button
                    onClick={() => navigator.clipboard.writeText(generateCSS())}
                    className="btn-secondary w-full mt-3"
                  >
                    Copy CSS
                  </button>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Element Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Type:</span>
                      <span>{selectedElement.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">ID:</span>
                      <span className="font-mono text-xs">{selectedElement.elementId}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="space-y-4">
                <h3 className="font-medium">Comments</h3>
                {elementComments.length === 0 ? (
                  <p className="text-sm text-text-secondary">No comments on this element</p>
                ) : (
                  <div className="space-y-3">
                    {elementComments.map((comment) => (
                      <div key={comment.commentId} className="p-3 bg-gray-50 rounded-md">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-sm">{comment.userName}</span>
                          <span className="text-xs text-text-secondary">
                            {new Date(comment.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">{comment.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};