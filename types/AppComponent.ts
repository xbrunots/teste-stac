export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface AppComponent {
  id: string;
  type: ComponentType;
  position: Position;
  size: Size;
  props: Record<string, any>;
  style?: Record<string, any>;
}

export type ComponentType = 
  | 'text' 
  | 'button' 
  | 'image' 
  | 'input' 
  | 'container' 
  | 'list'
  | 'header'
  | 'card';

export interface ComponentTemplate {
  type: ComponentType;
  name: string;
  icon: string;
  defaultProps: Record<string, any>;
  defaultSize: Size;
  color: string;
}