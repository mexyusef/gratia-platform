
import React, { memo } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { X, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ToolNodeData {
  label: string;
  type: string;
  icon?: LucideIcon;
}

const ToolNode = ({ data, id }: NodeProps<ToolNodeData>) => {
  const { deleteElements } = useReactFlow();

  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  const getNodeColor = (type: string) => {
    const colorMap: { [key: string]: string } = {
      start: 'bg-green-500',
      stop: 'bg-red-500',
      pause: 'bg-yellow-500',
      trigger: 'bg-purple-500',
      database: 'bg-blue-500',
      file: 'bg-gray-500',
      upload: 'bg-indigo-500',
      download: 'bg-teal-500',
      email: 'bg-orange-500',
      webhook: 'bg-pink-500',
      notification: 'bg-amber-500',
      message: 'bg-cyan-500',
      condition: 'bg-emerald-500',
      filter: 'bg-violet-500',
      loop: 'bg-rose-500',
      calculator: 'bg-slate-500',
      user: 'bg-lime-500',
      team: 'bg-sky-500',
      assignment: 'bg-fuchsia-500',
      schedule: 'bg-red-400',
      timer: 'bg-orange-400',
      delay: 'bg-yellow-400',
      success: 'bg-green-400',
      error: 'bg-red-400',
      warning: 'bg-yellow-400',
      analytics: 'bg-blue-400',
      settings: 'bg-gray-400',
      code: 'bg-slate-600',
      approval: 'bg-indigo-400',
      send: 'bg-teal-400',
      llm: 'bg-purple-600',
      prompt: 'bg-indigo-600',
      embedding: 'bg-blue-600',
      chat: 'bg-green-600',
      completion: 'bg-orange-600',
      vision: 'bg-pink-600',
    };
    return colorMap[type] || 'bg-gray-500';
  };

  const IconComponent = data.icon;

  return (
    <div className="tool-node rounded-lg border-2 border-slate-200 bg-white shadow-lg min-w-[120px] relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={handleDelete}
        className="absolute -top-2 -right-2 h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 bg-white border border-slate-200 rounded-full z-10"
      >
        <X size={12} />
      </Button>
      
      <div className={`p-4 text-center ${getNodeColor(data.type)} rounded-t-lg`}>
        {IconComponent && <IconComponent className="w-6 h-6 text-white mx-auto mb-2" />}
        <div className="text-white font-medium text-sm">{data.label}</div>
      </div>
      
      <div className="p-2 bg-white rounded-b-lg">
        <div className="text-xs text-slate-600 text-center">
          {data.type}
        </div>
      </div>
      
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 rounded-full border-2 border-white bg-blue-600 left-[-7px]"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 rounded-full border-2 border-white bg-teal-600 right-[-7px]"
      />
    </div>
  );
};

export default memo(ToolNode);
