
// Define initial nodes and edges for the workflow
export const initialNodes = [
  {
    id: 'node-1',
    type: 'customNode',
    position: { x: 100, y: 100 },
    data: { label: 'Project Start' },
  },
  {
    id: 'node-2',
    type: 'customNode',
    position: { x: 400, y: 100 },
    data: { label: 'Research Phase' },
  },
  {
    id: 'node-3',
    type: 'customNode',
    position: { x: 400, y: 250 },
    data: { label: 'Analysis' },
  },
];

export const initialEdges = [
  {
    id: 'edge-1-2',
    source: 'node-1',
    target: 'node-2',
    animated: true,
  },
  {
    id: 'edge-2-3',
    source: 'node-2',
    target: 'node-3',
  },
];
