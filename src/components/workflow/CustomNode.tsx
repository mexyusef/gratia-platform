
import React, { useState, memo } from 'react';
import { Handle, Position, NodeProps, useReactFlow } from '@xyflow/react';
import { ChevronDown, ChevronUp, Check, User, Calendar, Clock, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const CustomNode = ({ data, id }: NodeProps) => {
  const [expanded, setExpanded] = useState(false);
  const [taskName, setTaskName] = useState(data.label ? String(data.label) : 'New Task');
  const { deleteElements } = useReactFlow();

  const handleDelete = () => {
    deleteElements({ nodes: [{ id }] });
  };

  return (
    <div className="custom-node rounded-lg border-2 border-slate-200 bg-white shadow-lg min-w-[240px]">
      <div className="p-3 border-b bg-slate-50 rounded-t-lg">
        <div className="flex items-center justify-between">
          <Input 
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            className="h-8 bg-transparent font-medium border-0 focus-visible:ring-0 p-0 text-slate-800"
          />
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="h-6 w-6 p-0 text-slate-600 hover:text-slate-800"
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <X size={14} />
            </Button>
          </div>
        </div>
      </div>
      
      {expanded && (
        <div className="p-3 text-left bg-white">
          <div className="grid gap-2 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <User size={14} />
              <span>Assigned to: Unassigned</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar size={14} />
              <span>Due date: Not set</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Clock size={14} />
              <span>Estimated time: Not set</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Check size={14} />
              <span>Status: Not started</span>
            </div>
          </div>
        </div>
      )}
      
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

export default memo(CustomNode);
