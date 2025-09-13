import React, { createContext, useContext, useState, useEffect } from 'react';

const CollaborationContext = createContext();

export const useCollaboration = () => {
  const context = useContext(CollaborationContext);
  if (!context) {
    throw new Error('useCollaboration must be used within a CollaborationProvider');
  }
  return context;
};

export const CollaborationProvider = ({ children }) => {
  const [collaborators, setCollaborators] = useState([
    { userId: 'user1', name: 'You', isOnline: true, cursor: null },
    { userId: 'user2', name: 'Sarah Chen', isOnline: true, cursor: { x: 150, y: 200 } },
    { userId: 'user3', name: 'Mike Johnson', isOnline: false, cursor: null }
  ]);

  const [comments, setComments] = useState([
    {
      commentId: '1',
      elementId: '1',
      userId: 'user2',
      userName: 'Sarah Chen',
      content: 'Could we make this button larger?',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      x: 125,
      y: 130
    }
  ]);

  // Simulate real-time cursor movement
  useEffect(() => {
    const interval = setInterval(() => {
      setCollaborators(prev => prev.map(collab => 
        collab.userId === 'user2' && collab.isOnline
          ? { 
              ...collab, 
              cursor: { 
                x: 100 + Math.random() * 200, 
                y: 150 + Math.random() * 100 
              }
            }
          : collab
      ));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const addComment = (elementId, content, x, y) => {
    const newComment = {
      commentId: Date.now().toString(),
      elementId,
      userId: 'user1',
      userName: 'You',
      content,
      timestamp: new Date().toISOString(),
      x,
      y
    };
    setComments(prev => [...prev, newComment]);
  };

  const updateCursor = (x, y) => {
    setCollaborators(prev => prev.map(collab =>
      collab.userId === 'user1'
        ? { ...collab, cursor: { x, y } }
        : collab
    ));
  };

  const value = {
    collaborators,
    comments,
    addComment,
    updateCursor
  };

  return (
    <CollaborationContext.Provider value={value}>
      {children}
    </CollaborationContext.Provider>
  );
};