import React, { useState, useRef, useCallback } from 'react';

export const CanvasElement = ({ element, isSelected, onSelect, onUpdate, zoom }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [elementStart, setElementStart] = useState({ x: 0, y: 0 });
  const elementRef = useRef(null);

  const handleMouseDown = useCallback((e) => {
    e.stopPropagation();
    onSelect();

    const rect = elementRef.current.getBoundingClientRect();
    const elementRect = { x: element.x, y: element.y, width: element.width, height: element.height };
    
    // Check if clicking near the edge for resizing
    const clickX = (e.clientX - rect.left) / (zoom / 100);
    const clickY = (e.clientY - rect.top) / (zoom / 100);
    
    const isNearRightEdge = clickX > elementRect.width - 10;
    const isNearBottomEdge = clickY > elementRect.height - 10;
    
    if ((isNearRightEdge || isNearBottomEdge) && isSelected) {
      setIsResizing(true);
    } else {
      setIsDragging(true);
    }

    setDragStart({ x: e.clientX, y: e.clientY });
    setElementStart({ x: element.x, y: element.y });
  }, [element, isSelected, onSelect, zoom]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging && !isResizing) return;

    const deltaX = (e.clientX - dragStart.x) / (zoom / 100);
    const deltaY = (e.clientY - dragStart.y) / (zoom / 100);

    if (isDragging) {
      onUpdate({
        x: Math.max(0, elementStart.x + deltaX),
        y: Math.max(0, elementStart.y + deltaY)
      });
    } else if (isResizing) {
      onUpdate({
        width: Math.max(20, element.width + deltaX),
        height: Math.max(20, element.height + deltaY)
      });
    }
  }, [isDragging, isResizing, dragStart, elementStart, element, onUpdate, zoom]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  const handleDoubleClick = useCallback((e) => {
    e.stopPropagation();
    if (element.type === 'text') {
      const newContent = prompt('Edit text:', element.content);
      if (newContent !== null) {
        onUpdate({ content: newContent });
      }
    }
  }, [element, onUpdate]);

  React.useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

  const getElementStyle = () => {
    const baseStyle = {
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      position: 'absolute',
      cursor: isDragging ? 'grabbing' : 'grab',
      userSelect: 'none'
    };

    switch (element.type) {
      case 'rectangle':
        return {
          ...baseStyle,
          backgroundColor: element.styles.fill,
          borderRadius: element.styles.borderRadius || 0,
          border: isSelected ? '2px solid #3B82F6' : 'none'
        };
      
      case 'circle':
        return {
          ...baseStyle,
          backgroundColor: element.styles.fill,
          borderRadius: '50%',
          border: isSelected ? '2px solid #3B82F6' : 'none'
        };
      
      case 'text':
        return {
          ...baseStyle,
          color: element.styles.color,
          fontSize: element.styles.fontSize,
          fontWeight: element.styles.fontWeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '4px 8px',
          border: isSelected ? '2px solid #3B82F6' : '2px solid transparent',
          outline: 'none',
          cursor: 'text'
        };
      
      default:
        return {
          ...baseStyle,
          backgroundColor: element.styles.fill || '#6B7280',
          border: isSelected ? '2px solid #3B82F6' : 'none'
        };
    }
  };

  return (
    <div
      ref={elementRef}
      style={getElementStyle()}
      onMouseDown={handleMouseDown}
      onDoubleClick={handleDoubleClick}
      className={`canvas-element ${isSelected ? 'selected' : ''}`}
    >
      {element.type === 'text' && (
        <span style={{ pointerEvents: 'none' }}>
          {element.content || 'Text'}
        </span>
      )}
      
      {/* Resize handles */}
      {isSelected && (
        <>
          <div
            className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary border border-white cursor-se-resize"
            style={{ borderRadius: '2px' }}
          />
        </>
      )}
    </div>
  );
};