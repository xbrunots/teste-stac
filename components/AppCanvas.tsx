import React, { useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import { AppComponent, ComponentTemplate } from '@/types/AppComponent';
import { useAppBuilder } from '@/hooks/useAppBuilder';
import CanvasComponent from './CanvasComponent';

interface AppCanvasProps {
  onDropComponent: (template: ComponentTemplate, position: { x: number; y: number }) => void;
}

export default function AppCanvas({ onDropComponent }: AppCanvasProps) {
  const { components, selectedComponent, selectComponent, canvasSize } = useAppBuilder();
  const [draggedTemplate, setDraggedTemplate] = useState<ComponentTemplate | null>(null);

  const handleCanvasPress = () => {
    if (selectedComponent) {
      selectComponent(null);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Preview do App</Text>
        <Text style={styles.subHeaderText}>{components.length} componentes adicionados</Text>
      </View>
      
      <View 
        style={[styles.canvas, { width: canvasSize.width, height: canvasSize.height }]}
        onTouchStart={handleCanvasPress}
      >
        {components.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              Arraste componentes da paleta para começar a construir seu app
            </Text>
          </View>
        )}
        
        {components.map((component) => (
          <CanvasComponent
            key={component.id}
            component={component}
            isSelected={selectedComponent?.id === component.id}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    paddingTop: 32,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    minWidth: 300,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subHeaderText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
  canvas: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 60,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 28,
    maxWidth: 400,
  },
});