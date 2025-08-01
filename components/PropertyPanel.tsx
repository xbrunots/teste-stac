import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppBuilder } from '@/hooks/useAppBuilder';

export default function PropertyPanel() {
  const { selectedComponent, updateComponent, clearCanvas } = useAppBuilder();
  const [tempValues, setTempValues] = useState<Record<string, string>>({});

  if (!selectedComponent) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <MaterialIcons name="settings" size={24} color="#6B7280" />
          <Text style={styles.headerText}>Propriedades</Text>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Selecione um componente para editar suas propriedades
          </Text>
        </View>
        <TouchableOpacity style={styles.clearButton} onPress={clearCanvas}>
          <MaterialIcons name="clear-all" size={20} color="#EF4444" />
          <Text style={styles.clearButtonText}>Limpar Tudo</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handlePropertyChange = (key: string, value: string) => {
    setTempValues(prev => ({ ...prev, [key]: value }));
    updateComponent(selectedComponent.id, {
      props: { ...selectedComponent.props, [key]: value }
    });
  };

  const renderPropertyEditor = (key: string, value: any) => {
    const displayValue = tempValues[key] !== undefined ? tempValues[key] : String(value);

    if (key === 'items' && Array.isArray(value)) {
      return (
        <View key={key} style={styles.propertyGroup}>
          <Text style={styles.propertyLabel}>Itens da Lista</Text>
          {value.map((item, index) => (
            <TextInput
              key={index}
              style={styles.propertyInput}
              value={item}
              onChangeText={(text) => {
                const newItems = [...value];
                newItems[index] = text;
                handlePropertyChange('items', newItems);
              }}
              placeholder={`Item ${index + 1}`}
            />
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              const newItems = [...value, `Item ${value.length + 1}`];
              handlePropertyChange('items', newItems);
            }}
          >
            <MaterialIcons name="add" size={16} color="#3B82F6" />
            <Text style={styles.addButtonText}>Adicionar Item</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View key={key} style={styles.propertyGroup}>
        <Text style={styles.propertyLabel}>
          {key === 'text' ? 'Texto' : 
           key === 'placeholder' ? 'Placeholder' :
           key === 'title' ? 'Título' :
           key === 'content' ? 'Conteúdo' :
           key === 'source' ? 'URL da Imagem' : key}
        </Text>
        <TextInput
          style={styles.propertyInput}
          value={displayValue}
          onChangeText={(text) => handlePropertyChange(key, text)}
          multiline={key === 'content'}
          numberOfLines={key === 'content' ? 3 : 1}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialIcons name="settings" size={24} color="#3B82F6" />
        <Text style={styles.headerText}>Propriedades</Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.componentInfo}>
          <Text style={styles.componentType}>
            {selectedComponent.type.toUpperCase()}
          </Text>
          <Text style={styles.componentId}>ID: {selectedComponent.id.slice(0, 8)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Posição</Text>
          <View style={styles.positionRow}>
            <View style={styles.positionInput}>
              <Text style={styles.positionLabel}>X</Text>
              <Text style={styles.positionValue}>
                {Math.round(selectedComponent.position.x)}
              </Text>
            </View>
            <View style={styles.positionInput}>
              <Text style={styles.positionLabel}>Y</Text>
              <Text style={styles.positionValue}>
                {Math.round(selectedComponent.position.y)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propriedades</Text>
          {Object.entries(selectedComponent.props).map(([key, value]) => 
            renderPropertyEditor(key, value)
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 320,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 1,
    borderLeftColor: '#E2E8F0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  headerText: {
    marginLeft: 12,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
  componentInfo: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  componentType: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  componentId: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  section: {
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  propertyGroup: {
    marginBottom: 16,
  },
  propertyLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
    fontWeight: '500',
  },
  propertyInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
    minHeight: 44,
  },
  positionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  positionInput: {
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 6,
  },
  positionLabel: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  positionValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: 'bold',
    marginTop: 2,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 8,
    backgroundColor: '#EFF6FF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  addButtonText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '500',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    margin: 16,
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  clearButtonText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '500',
  },
});