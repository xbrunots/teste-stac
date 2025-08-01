import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppBuilderProvider } from '@/contexts/AppBuilderContext';
import { useAppBuilder } from '@/hooks/useAppBuilder';
import ComponentPalette from '@/components/ComponentPalette';
import AppCanvas from '@/components/AppCanvas';
import PropertyPanel from '@/components/PropertyPanel';
import WebLayout from '@/components/WebLayout';
import { ComponentTemplate } from '@/types/AppComponent';

const { width: screenWidth } = Dimensions.get('window');

function AppBuilderScreen() {
  const { addComponent, canvasSize } = useAppBuilder();
  const [dragStartPosition, setDragStartPosition] = useState<{ x: number; y: number } | null>(null);

  const handleDragStart = (template: ComponentTemplate, startPosition: { x: number; y: number }) => {
    setDragStartPosition(startPosition);
    console.log('Drag iniciado para:', template.name, 'na posição:', startPosition);
  };

    const handleDropComponent = (template: ComponentTemplate, dropPosition: { x: number; y: number }) => {
    const paletteWidth = 280;
    const panelWidth = 320;
    const canvasStartX = paletteWidth + (screenWidth - paletteWidth - panelWidth - canvasSize.width) / 2;
    
    // Calcular posição relativa dentro do canvas
    const relativeX = Math.max(0, Math.min(
      canvasSize.width - template.defaultSize.width,
      dropPosition.x - canvasStartX
    ));
    
    const relativeY = Math.max(0, Math.min(
      canvasSize.height - template.defaultSize.height,
      dropPosition.y - 120 // Ajuste para header expandido
    ));

    const newComponent = {
      id: `${template.type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: template.type,
      position: { x: relativeX, y: relativeY },
      size: template.defaultSize,
      props: { ...template.defaultProps }
    };

    addComponent(newComponent);
    console.log('Componente adicionado:', newComponent);
  };

  return (
    <WebLayout>
      <ComponentPalette onDragStart={handleDragStart} />
      <AppCanvas onDropComponent={handleDropComponent} />
      <PropertyPanel />
    </WebLayout>
  );
}

export default function App() {
  return (
    <AppBuilderProvider>
      <AppBuilderScreen />
    </AppBuilderProvider>
  );
}

const styles = StyleSheet.create({
  // Estilos movidos para WebLayout component
});