import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface WebLayoutProps {
  children: React.ReactNode;
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function WebLayout({ children }: WebLayoutProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    minHeight: screenHeight,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    minHeight: screenHeight - 100, // Espaço para header do sistema
    maxWidth: screenWidth,
    alignSelf: 'center',
  },
});