import { useContext } from 'react';
import { AppBuilderContext } from '@/contexts/AppBuilderContext';

export function useAppBuilder() {
  const context = useContext(AppBuilderContext);
  if (!context) {
    throw new Error('useAppBuilder must be used within AppBuilderProvider');
  }
  return context;
}