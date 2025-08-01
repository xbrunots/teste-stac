import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, {
  useAnimatedGestureHandler,
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
  withSpring,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { AppComponent } from '@/types/AppComponent';
import { useAppBuilder } from '@/hooks/useAppBuilder';

interface CanvasComponentProps {
  component: AppComponent;
  isSelected: boolean;
}

export default function CanvasComponent({ component, isSelected }: CanvasComponentProps) {
  const { updateComponent, selectComponent, removeComponent } = useAppBuilder();
  const translateX = useSharedValue(component.position.x);
  const translateY = useSharedValue(component.position.y);

  const gestureHandler = useAnimatedGestureHandler({
    onStart: () => {
      runOnJS(selectComponent)(component);
    },
    onActive: (event) => {
      translateX.value = event.translationX + component.position.x;
      translateY.value = event.translationY + component.position.y;
    },
        onEnd: () => {
      const newX = Math.max(0, Math.min(800 - component.size.width, translateX.value));
      const newY = Math.max(0, Math.min(900 - component.size.height, translateY.value));
      
      translateX.value = withSpring(newX);
      translateY.value = withSpring(newY);
      
      runOnJS(updateComponent)(component.id, {
        position: { x: newX, y: newY }
      });
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value }
    ]
  }));

  const handleDelete = () => {
    removeComponent(component.id);
  };

  const renderComponentContent = () => {
    switch (component.type) {
      case 'header':
        return (
          <Text style={[styles.headerText, { color: '#1F2937' }]}>
            {component.props.text}
          </Text>
        );
      
      case 'text':
        return (
          <Text style={styles.text}>
            {component.props.text}
          </Text>
        );
      
      case 'button':
        return (
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>{component.props.text}</Text>
          </TouchableOpacity>
        );
      
      case 'input':
        return (
          <TextInput
            style={styles.input}
            placeholder={component.props.placeholder}
            editable={false}
          />
        );
      
      case 'image':
        return (
          <Image 
            source={{ uri: component.props.source }}
            style={styles.image}
            resizeMode="cover"
          />
        );
      
      case 'container':
        return (
          <View style={styles.containerContent}>
            <MaterialIcons name="crop-square" size={32} color="#9CA3AF" />
            <Text style={styles.placeholderText}>Container</Text>
          </View>
        );
      
      case 'card':
        return (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{component.props.title}</Text>
            <Text style={styles.cardContent}>{component.props.content}</Text>
          </View>
        );
      
      case 'list':
        return (
          <ScrollView style={styles.list}>
            {component.props.items.map((item: string, index: number) => (
              <Text key={index} style={styles.listItem}>• {item}</Text>
            ))}
          </ScrollView>
        );
      
      default:
        return <Text>Componente desconhecido</Text>;
    }
  };

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View
        style={[
          animatedStyle,
          {
            position: 'absolute',
            width: component.size.width,
            height: component.size.height,
          }
        ]}
      >
        <View style={[
          styles.componentWrapper,
          isSelected && styles.selectedWrapper
        ]}>
          {renderComponentContent()}
          
          {isSelected && (
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <MaterialIcons name="close" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  componentWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedWrapper: {
    borderWidth: 2,
    borderColor: '#3B82F6',
    shadowOpacity: 0.2,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#374151',
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  image: {
    flex: 1,
    borderRadius: 6,
  },
  containerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#9CA3AF',
  },
  placeholderText: {
    marginTop: 8,
    fontSize: 14,
    color: '#6B7280',
  },
  card: {
    flex: 1,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  cardContent: {
    fontSize: 14,
    color: '#6B7280',
  },
  list: {
    flex: 1,
  },
  listItem: {
    fontSize: 14,
    color: '#374151',
    paddingVertical: 4,
  },
  deleteButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
});