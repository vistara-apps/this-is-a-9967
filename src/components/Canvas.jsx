import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Square, 
  Circle, 
  Type, 
  Image as ImageIcon, 
  MousePointer,
  Hand,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useCollaboration } from '../context/CollaborationContext';
import { CanvasElement } from './CanvasElement';
import { CollaboratorCursor } from './CollaboratorCursor';
import { CommentMarker } from './CommentMarker';

export const Canvas = ({ project }) => {
  const { 
    selectedElement, 
    setSelectedElement, 
    addElement, 
    updateElement,
    currentArtboard,
    setCurrentArtboard 
  } = useProject();
  
  const { collaborators, comments, updateCursor, addComment } = useCollaboration();
  
  const [tool, setTool] = useState('select');
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showCommentDialog, setShowCommentDialog] = useState(false);
  const [commentPosition, setCommentPosition] = useState({ x: 0, y: 0 });
  const [commentText, setCommentText] = useState('');
  
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // Set initial artboard
  useEffect(() => {
    if (project && project.artboards.length > 0 && !currentArtboard) {
      setCurrentArtboard(project.artboards[0]);
    }
  }, [project, currentArtboard, setCurrentArtboard]);

  const artboard = currentArtboard || (project?.artboards?.[0]);

  const handleCanvasClick = useCallback((e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - pan.x) / (zoom / 100);
    const y = (e.clientY - rect.top - pan.y) / (zoom / 100);

    // Update cursor position for collaboration
    updateCursor(x, y);

    if (tool === 'select') {
      setSelectedElement(null);
    } else if (tool === 'comment') {
      setCommentPosition({ x, y });
      setShowCommentDialog(true);
    } else if (tool !== 'hand') {
      // Create new element
      const newElement = {
        artboardId: artboard.artboardId,
        type: tool,
        x: x - 50,
        y: y - 25,
        width: tool === 'text' ? 200 : 100,
        height: 50,
        styles: tool === 'rectangle' 
          ? { fill: '#3B82F6', borderRadius: 4 }
          : tool === 'circle'
          ? { fill: '#10B981' }
          : tool === 'text'
          ? { color: '#1F2937', fontSize: 16, fontWeight: 'normal' }
          : { fill: '#6B7280' },
        content: tool === 'text' ? 'Your text here' : null
      };

      addElement(artboard.artboardId, newElement);
      setTool('select');
    }
  }, [tool, zoom, pan, artboard, addElement, setSelectedElement, updateCursor]);

  const handleMouseDown = useCallback((e) => {
    if (tool === 'hand') {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  }, [tool, pan]);

  const handleMouseMove = useCallback((e) => {
    if (isDragging && tool === 'hand') {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  }, [isDragging, tool, dragStart]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleZoomIn = () => setZoom(Math.min(zoom + 25, 400));
  const handleZoomOut = () => setZoom(Math.max(zoom - 25, 25));
  const handleResetView = () => {
    setZoom(100);
    setPan({ x: 0, y: 0 });
  };

  const handleAddComment = () => {
    if (commentText.trim()) {
      addComment(null, commentText, commentPosition.x, commentPosition.y);
      setCommentText('');
      setShowCommentDialog(false);
    }
  };

  const tools = [
    { id: 'select', icon: MousePointer, label: 'Select' },
    { id: 'hand', icon: Hand, label: 'Pan' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'image', icon: ImageIcon, label: 'Image' },
  ];

  if (!artboard) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-text-secondary">No artboard available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50 relative">
      {/* Toolbar */}
      <div className="bg-surface border-b border-gray-200 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {tools.map((toolItem) => (
              <button
                key={toolItem.id}
                onClick={() => setTool(toolItem.id)}
                className={`p-2 rounded-md transition-colors ${
                  tool === toolItem.id 
                    ? 'bg-primary text-white' 
                    : 'hover:bg-gray-100 text-text-secondary'
                }`}
                title={toolItem.label}
              >
                <toolItem.icon size={18} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleZoomOut}
              className="btn-ghost p-2"
              title="Zoom out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-sm font-medium w-12 text-center">
              {zoom}%
            </span>
            <button
              onClick={handleZoomIn}
              className="btn-ghost p-2"
              title="Zoom in"
            >
              <ZoomIn size={18} />
            </button>
            <button
              onClick={handleResetView}
              className="btn-ghost p-2"
              title="Reset view"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-hidden relative cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        style={{ cursor: tool === 'hand' ? 'grab' : tool === 'select' ? 'default' : 'crosshair' }}
      >
        <div
          ref={canvasRef}
          className="relative bg-white shadow-lg mx-auto my-8"
          style={{
            width: artboard.width * (zoom / 100),
            height: artboard.height * (zoom / 100),
            transform: `translate(${pan.x}px, ${pan.y}px)`,
            transformOrigin: 'center center'
          }}
          onClick={handleCanvasClick}
        >
          {/* Artboard content */}
          {artboard.elements.map((element) => (
            <CanvasElement
              key={element.elementId}
              element={element}
              isSelected={selectedElement?.elementId === element.elementId}
              onSelect={() => setSelectedElement(element)}
              onUpdate={(updates) => updateElement(element.elementId, updates)}
              zoom={zoom}
            />
          ))}

          {/* Collaborator cursors */}
          {collaborators
            .filter(c => c.isOnline && c.cursor && c.userId !== 'user1')
            .map((collaborator) => (
              <CollaboratorCursor
                key={collaborator.userId}
                collaborator={collaborator}
                zoom={zoom}
              />
            ))}

          {/* Comments */}
          {comments.map((comment) => (
            <CommentMarker
              key={comment.commentId}
              comment={comment}
              zoom={zoom}
            />
          ))}
        </div>
      </div>

      {/* Comment Dialog */}
      {showCommentDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-4 w-80 max-w-[90vw] shadow-card">
            <h3 className="font-medium mb-3">Add Comment</h3>
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              rows={3}
              autoFocus
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAddComment}
                className="btn-primary flex-1"
                disabled={!commentText.trim()}
              >
                Add Comment
              </button>
              <button
                onClick={() => {
                  setShowCommentDialog(false);
                  setCommentText('');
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
  );
};