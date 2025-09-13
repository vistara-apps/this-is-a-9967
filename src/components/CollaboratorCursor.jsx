import React from 'react';

export const CollaboratorCursor = ({ collaborator, zoom }) => {
  if (!collaborator.cursor) return null;

  const cursorColor = collaborator.userId === 'user2' ? '#10B981' : '#F59E0B';

  return (
    <div
      className="absolute pointer-events-none z-50"
      style={{
        left: collaborator.cursor.x,
        top: collaborator.cursor.y,
        transform: 'translate(-2px, -2px)'
      }}
    >
      {/* Cursor pointer */}
      <svg width="20" height="20" viewBox="0 0 20 20" className="absolute">
        <path
          d="M3 3L17 9L11 11L9 17L3 3Z"
          fill={cursorColor}
          stroke="white"
          strokeWidth="1"
        />
      </svg>
      
      {/* Name tag */}
      <div
        className="absolute top-5 left-2 px-2 py-1 rounded text-white text-xs font-medium whitespace-nowrap"
        style={{ backgroundColor: cursorColor }}
      >
        {collaborator.name}
      </div>
    </div>
  );
};