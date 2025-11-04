
import React, { useCallback, useRef, useEffect, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Panel,
  Connection,
  Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Download, Save, Palette } from 'lucide-react';
import CustomNode from '@/components/workflow/CustomNode';
import ToolNode from '@/components/workflow/ToolNode';
import LLMNode from '@/components/workflow/LLMNode';
import ToolPanel from '@/components/workflow/ToolPanel';
import { initialNodes, initialEdges } from '@/components/workflow/initial-elements';
import { usePersistence } from '@/contexts/PersistenceContext';
import * as LucideIcons from 'lucide-react';

import '../components/workflow/workflow.css';

const nodeTypes = {
  customNode: CustomNode,
  toolNode: ToolNode,
  llmNode: LLMNode,
};

const backgroundColors = [
  { name: 'Light', value: '#f8fafc', class: 'bg-slate-50' },
  { name: 'Dark', value: '#1e293b', class: 'bg-slate-800' },
  { name: 'Blue', value: '#dbeafe', class: 'bg-blue-100' },
  { name: 'Green', value: '#dcfce7', class: 'bg-green-100' },
  { name: 'Purple', value: '#f3e8ff', class: 'bg-purple-100' },
  { name: 'Gray', value: '#f1f5f9', class: 'bg-slate-100' },
];

const WorkflowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [backgroundColor, setBackgroundColor] = useState(backgroundColors[0]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<any>(null);
  const { saveData, loadData } = usePersistence();

  // Load from localStorage on mount
  useEffect(() => {
    const savedWorkflow = loadData('workflow-builder-state');
    if (savedWorkflow) {
      const { nodes: savedNodes, edges: savedEdges, backgroundColor: savedBgColor } = savedWorkflow;
      if (savedNodes && savedEdges) {
        setNodes(savedNodes);
        setEdges(savedEdges);
      }
      if (savedBgColor) {
        setBackgroundColor(savedBgColor);
      }
    }
  }, [loadData, setNodes, setEdges]);

  // Save to localStorage whenever nodes, edges, or background color change
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      saveData('workflow-builder-state', { nodes, edges, backgroundColor });
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [nodes, edges, backgroundColor, saveData]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/nodelabel');
      const iconName = event.dataTransfer.getData('application/nodeicon');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      if (reactFlowInstance && reactFlowWrapper.current) {
        const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
        const position = reactFlowInstance.screenToFlowPosition({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        // Get the icon component from lucide-react
        const IconComponent = iconName ? (LucideIcons as any)[iconName] : undefined;

        let nodeType = 'toolNode';
        if (type === 'customNode') {
          nodeType = 'customNode';
        } else if (type === 'llm') {
          nodeType = 'llmNode';
        }

        const newNode = {
          id: `${type}-${Date.now()}`,
          type: nodeType,
          position,
          data: { 
            label,
            type,
            icon: IconComponent,
          },
        };

        setNodes((nds) => nds.concat(newNode));
      }
    },
    [reactFlowInstance, setNodes]
  );

  const addNewNode = () => {
    const newNode = {
      id: `task-${nodes.length + 1}`,
      type: 'customNode',
      position: { x: 250, y: 100 + nodes.length * 80 },
      data: { label: `Task ${nodes.length + 1}` }
    };

    setNodes((nds) => [...nds, newNode]);
  };

  const saveWorkflow = () => {
    const flowData = { nodes, edges, backgroundColor };
    saveData('workflow-builder-manual-save', flowData);
    console.log('Workflow saved:', flowData);
  };

  const downloadWorkflow = () => {
    const flowData = JSON.stringify({ nodes, edges, backgroundColor }, null, 2);
    const blob = new Blob([flowData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'workflow.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearWorkflow = () => {
    setNodes([]);
    setEdges([]);
    setBackgroundColor(backgroundColors[0]);
    saveData('workflow-builder-state', { nodes: [], edges: [], backgroundColor: backgroundColors[0] });
  };

  return (
    <PageLayout className="p-0">
      <div className="pb-0 pt-12 px-4 sm:px-6">
        <PageHeader
          title="Workflow Builder"
          subtitle="Create and manage custom workflows for your projects"
        />
      </div>
      
      <div className="flex h-[calc(100vh-200px)] border-t border-gray-200 mt-8">
        <ToolPanel />
        
        <div className="flex-1" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            attributionPosition="bottom-right"
            style={{ backgroundColor: backgroundColor.value }}
          >
            <Background />
            <Controls />
            <MiniMap />
            
            <Panel position="top-left" className="glass-panel bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md flex gap-2">
              <Button onClick={addNewNode} size="sm" className="flex items-center gap-2">
                <Plus size={16} /> Add Task
              </Button>
              <Button onClick={saveWorkflow} variant="outline" size="sm" className="flex items-center gap-2">
                <Save size={16} /> Save
              </Button>
              <Button onClick={downloadWorkflow} variant="outline" size="sm" className="flex items-center gap-2">
                <Download size={16} /> Export
              </Button>
              <div className="relative">
                <Button 
                  onClick={() => setShowColorPicker(!showColorPicker)}
                  variant="outline" 
                  size="sm" 
                  className="flex items-center gap-2"
                >
                  <Palette size={16} /> Background
                </Button>
                {showColorPicker && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border p-3 z-50 min-w-[200px]">
                    <div className="grid grid-cols-2 gap-2">
                      {backgroundColors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => {
                            setBackgroundColor(color);
                            setShowColorPicker(false);
                          }}
                          className={`p-2 rounded-lg border-2 ${
                            backgroundColor.name === color.name ? 'border-blue-500' : 'border-gray-200'
                          } ${color.class} hover:border-blue-300 transition-colors`}
                        >
                          <div className="text-xs font-medium text-gray-700">{color.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <Button onClick={clearWorkflow} variant="destructive" size="sm" className="flex items-center gap-2">
                <Trash2 size={16} /> Clear
              </Button>
            </Panel>
          </ReactFlow>
        </div>
      </div>
    </PageLayout>
  );
};

export default WorkflowBuilder;
