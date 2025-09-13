import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export const CommentMarker = ({ comment, zoom }) => {
  const [showComment, setShowComment] = useState(false);

  return (
    <div
      className="absolute z-40"
      style={{
        left: comment.x,
        top: comment.y,
        transform: 'translate(-8px, -8px)'
      }}
    >
      {/* Comment marker */}
      <button
        onClick={() => setShowComment(!showComment)}
        className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-white shadow-sm flex items-center justify-center hover:bg-yellow-300 transition-colors"
      >
        <MessageCircle size={10} className="text-white" />
      </button>

      {/* Comment bubble */}
      {showComment && (
        <div className="absolute top-6 left-0 w-64 bg-surface rounded-lg shadow-card border border-gray-200 p-3 animate-fade-in">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="font-medium text-sm">{comment.userName}</p>
              <p className="text-xs text-text-secondary">
                {new Date(comment.timestamp).toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => setShowComment(false)}
              className="text-text-secondary hover:text-text-primary"
            >
              <X size={14} />
            </button>
          </div>
          <p className="text-sm">{comment.content}</p>
        </div>
      )}
    </div>
  );
};