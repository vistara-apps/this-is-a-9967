import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      projectId: '1',
      projectName: 'Sample Project',
      ownerId: 'user1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      artboards: [
        {
          artboardId: '1',
          projectId: '1',
          artboardName: 'Home Screen',
          width: 375,
          height: 812,
          elements: [
            {
              elementId: '1',
              artboardId: '1',
              type: 'rectangle',
              x: 50,
              y: 100,
              width: 275,
              height: 60,
              styles: { fill: '#3B82F6', borderRadius: 8 },
              content: null
            },
            {
              elementId: '2',
              artboardId: '1',
              type: 'text',
              x: 60,
              y: 115,
              width: 255,
              height: 30,
              styles: { color: 'white', fontSize: 18, fontWeight: 'bold' },
              content: 'Welcome to ProtoFlow'
            }
          ]
        }
      ],
      versions: []
    }
  ]);

  const [selectedElement, setSelectedElement] = useState(null);
  const [currentArtboard, setCurrentArtboard] = useState(null);

  const createProject = useCallback((name) => {
    const newProject = {
      projectId: uuidv4(),
      projectName: name,
      ownerId: 'user1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      artboards: [{
        artboardId: uuidv4(),
        projectId: uuidv4(),
        artboardName: 'Artboard 1',
        width: 375,
        height: 812,
        elements: []
      }],
      versions: []
    };

    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, []);

  const updateProject = useCallback((projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? { ...p, ...updates, updatedAt: new Date().toISOString() }
        : p
    ));
  }, []);

  const addElement = useCallback((artboardId, element) => {
    setProjects(prev => prev.map(project => ({
      ...project,
      artboards: project.artboards.map(artboard => 
        artboard.artboardId === artboardId
          ? { ...artboard, elements: [...artboard.elements, { ...element, elementId: uuidv4() }] }
          : artboard
      )
    })));
  }, []);

  const updateElement = useCallback((elementId, updates) => {
    setProjects(prev => prev.map(project => ({
      ...project,
      artboards: project.artboards.map(artboard => ({
        ...artboard,
        elements: artboard.elements.map(element =>
          element.elementId === elementId
            ? { ...element, ...updates }
            : element
        )
      }))
    })));
  }, []);

  const deleteElement = useCallback((elementId) => {
    setProjects(prev => prev.map(project => ({
      ...project,
      artboards: project.artboards.map(artboard => ({
        ...artboard,
        elements: artboard.elements.filter(element => element.elementId !== elementId)
      }))
    })));
    setSelectedElement(null);
  }, []);

  const value = {
    projects,
    selectedElement,
    setSelectedElement,
    currentArtboard,
    setCurrentArtboard,
    createProject,
    updateProject,
    addElement,
    updateElement,
    deleteElement
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};