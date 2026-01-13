import { Node, Edge } from 'reactflow';

export enum NodeType {
  START = 'input',
  PROCESS = 'default',
  DECISION = 'output', // Using output as a proxy for decision style ending or custom
  ANNOTATION = 'annotation'
}

export interface FlowData {
  initialNodes: Node[];
  initialEdges: Edge[];
}

export interface LegendItem {
  color: string;
  label: string;
  description: string;
}