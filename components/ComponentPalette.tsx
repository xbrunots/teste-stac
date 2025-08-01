import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, {
  useAnimatedGestureHandler,
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
  withSpring,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { COMPONENT_TEMPLATES } from '@/constants/ComponentTemplates';
import { ComponentTemplate } from '@/types/AppComponent';

interface ComponentPaletteProps {
  onDragStart: (template: ComponentTemplate, startPosition: { x: number; y: number }) => void;
}

export default function ComponentPalette({ onDragStart }: ComponentPaletteProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Componentes</Text>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {COMPONENT_TEMPLATES.map((template) => (
          <PaletteItem 
            key={template.type} 
            template={template} 
            onDragStart={onDragStart}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function PaletteItem({ 
  template, 
  onDragStart 
}: { 
  template: ComponentTemplate;
  onDragStart: (template: ComponentTemplate, startPosition: { x: number; y: number }) => void;
}) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, context) => {
      scale.value = withSpring(1.1);
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
      translateY.value = context.startY + event.translationY;
      
      if (Math.abs(event.translationX) > 20 || Math.abs(event.translationY) > 20) {
        runOnJS(onDragStart)(template, {
          x: event.absoluteX,
          y: event.absoluteY
        });
      }
    },
    onEnd: () => {
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
      scale.value = withSpring(1);
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value }
    ]
  }));

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[animatedStyle]}>
        <View style={[styles.paletteItem, { borderLeftColor: template.color }]}>
          <MaterialIcons 
            name={template.icon as any} 
            size={24} 
            color={template.color} 
          />
          <Text style={styles.itemName}>{template.name}</Text>
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 280,
    backgroundColor: '#F8FAFC',
    borderRightWidth: 1,
    borderRightColor: '#E2E8F0',
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  paletteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  itemName: {
    marginLeft: 12,
    fontSize: 16,
    color: '#374151',
    fontWeight: '600',
  },
});