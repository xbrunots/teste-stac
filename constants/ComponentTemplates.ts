import { ComponentTemplate } from '@/types/AppComponent';

export const COMPONENT_TEMPLATES: ComponentTemplate[] = [
  {
    type: 'header',
    name: 'Cabeçalho',
    icon: 'title',
    defaultProps: { text: 'Meu App' },
    defaultSize: { width: 300, height: 60 },
    color: '#3B82F6'
  },
  {
    type: 'text',
    name: 'Texto',
    icon: 'text-fields',
    defaultProps: { text: 'Texto exemplo' },
    defaultSize: { width: 200, height: 40 },
    color: '#6B7280'
  },
  {
    type: 'button',
    name: 'Botão',
    icon: 'smart-button',
    defaultProps: { text: 'Clique aqui' },
    defaultSize: { width: 150, height: 50 },
    color: '#10B981'
  },
  {
    type: 'input',
    name: 'Campo de Texto',
    icon: 'text-format',
    defaultProps: { placeholder: 'Digite algo...' },
    defaultSize: { width: 250, height: 45 },
    color: '#F59E0B'
  },
  {
    type: 'image',
    name: 'Imagem',
    icon: 'image',
    defaultProps: { source: 'https://via.placeholder.com/200x150' },
    defaultSize: { width: 200, height: 150 },
    color: '#8B5CF6'
  },
  {
    type: 'container',
    name: 'Container',
    icon: 'crop-square',
    defaultProps: {},
    defaultSize: { width: 280, height: 200 },
    color: '#EF4444'
  },
  {
    type: 'card',
    name: 'Cartão',
    icon: 'credit-card',
    defaultProps: { title: 'Título do Cartão', content: 'Conteúdo aqui' },
    defaultSize: { width: 280, height: 120 },
    color: '#06B6D4'
  },
  {
    type: 'list',
    name: 'Lista',
    icon: 'list',
    defaultProps: { items: ['Item 1', 'Item 2', 'Item 3'] },
    defaultSize: { width: 280, height: 180 },
    color: '#84CC16'
  }
];