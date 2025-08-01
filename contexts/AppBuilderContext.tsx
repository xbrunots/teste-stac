import React, { createContext, ReactNode, useState } from 'react';
import { AppComponent } from '@/types/AppComponent';

interface AppBuilderContextType {
  components: AppComponent[];
  selectedComponent: AppComponent | null;
  addComponent: (component: AppComponent) => void;
  updateComponent: (id: string, updates: Partial<AppComponent>) => void;
  removeComponent: (id: string) => void;
  selectComponent: (component: AppComponent | null) => void;
  clearCanvas: () => void;
  canvasSize: { width: number; height: number };
}

export const AppBuilderContext = createContext<AppBuilderContextType | undefined>(undefined);

export function AppBuilderProvider({ children }: { children: ReactNode }) {
  const [components, setComponents] = useState<AppComponent[]>([]);
  const [selectedComponent, setSelectedComponent] = useState<AppComponent | null>(null);
  const [canvasSize] = useState({ width: 800, height: 900 });

  const addComponent = (component: AppComponent) => {
    setComponents(prev => [...prev, component]);
  };

  const updateComponent = (id: string, updates: Partial<AppComponent>) => {
    setComponents(prev => 
      prev.map(comp => comp.id === id ? { ...comp, ...updates } : comp)
    );
    
    if (selectedComponent?.id === id) {
      setSelectedComponent(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const removeComponent = (id: string) => {
    setComponents(prev => prev.filter(comp => comp.id !== id));
    if (selectedComponent?.id === id) {
      setSelectedComponent(null);
    }
  };

  const selectComponent = (component: AppComponent | null) => {
    setSelectedComponent(component);
  };

  const clearCanvas = () => {
    setComponents([]);
    setSelectedComponent(null);
  };

  return (
    <AppBuilderContext.Provider value={{
      components,
      selectedComponent,
      addComponent,
      updateComponent,
      removeComponent,
      selectComponent,
      clearCanvas,
      canvasSize
    }}>
      {children}
    </AppBuilderContext.Provider>
  );
}