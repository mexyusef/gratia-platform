
import React from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  FileText, 
  Mail, 
  Database, 
  Code, 
  Webhook, 
  Calendar, 
  Clock, 
  User, 
  Users, 
  Filter, 
  GitBranch, 
  Repeat, 
  Timer, 
  Bell, 
  Settings, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Upload, 
  Download, 
  Send, 
  MessageSquare,
  Calculator,
  FileCheck,
  Zap,
  Target,
  BarChart3,
  Brain,
  MessageCircle,
  FileInput,
  Eye,
  Layers
} from 'lucide-react';

const toolCategories = [
  {
    name: 'Actions',
    tools: [
      { type: 'start', label: 'Start', icon: Play, color: 'bg-green-500' },
      { type: 'stop', label: 'Stop', icon: Square, color: 'bg-red-500' },
      { type: 'pause', label: 'Pause', icon: Pause, color: 'bg-yellow-500' },
      { type: 'trigger', label: 'Trigger', icon: Zap, color: 'bg-purple-500' },
    ]
  },
  {
    name: 'Data',
    tools: [
      { type: 'database', label: 'Database', icon: Database, color: 'bg-blue-500' },
      { type: 'file', label: 'File', icon: FileText, color: 'bg-gray-500' },
      { type: 'upload', label: 'Upload', icon: Upload, color: 'bg-indigo-500' },
      { type: 'download', label: 'Download', icon: Download, color: 'bg-teal-500' },
    ]
  },
  {
    name: 'Communication',
    tools: [
      { type: 'email', label: 'Email', icon: Mail, color: 'bg-orange-500' },
      { type: 'webhook', label: 'Webhook', icon: Webhook, color: 'bg-pink-500' },
      { type: 'notification', label: 'Notification', icon: Bell, color: 'bg-amber-500' },
      { type: 'message', label: 'Message', icon: MessageSquare, color: 'bg-cyan-500' },
    ]
  },
  {
    name: 'Logic',
    tools: [
      { type: 'condition', label: 'Condition', icon: GitBranch, color: 'bg-emerald-500' },
      { type: 'filter', label: 'Filter', icon: Filter, color: 'bg-violet-500' },
      { type: 'loop', label: 'Loop', icon: Repeat, color: 'bg-rose-500' },
      { type: 'calculator', label: 'Calculator', icon: Calculator, color: 'bg-slate-500' },
    ]
  },
  {
    name: 'LLM/AI',
    tools: [
      { type: 'llm', label: 'LLM', icon: Brain, color: 'bg-purple-600' },
      { type: 'prompt', label: 'Prompt', icon: FileInput, color: 'bg-indigo-600' },
      { type: 'embedding', label: 'Embedding', icon: Layers, color: 'bg-blue-600' },
      { type: 'chat', label: 'Chat', icon: MessageCircle, color: 'bg-green-600' },
      { type: 'completion', label: 'Completion', icon: FileText, color: 'bg-orange-600' },
      { type: 'vision', label: 'Vision', icon: Eye, color: 'bg-pink-600' },
    ]
  },
  {
    name: 'Users',
    tools: [
      { type: 'user', label: 'User', icon: User, color: 'bg-lime-500' },
      { type: 'team', label: 'Team', icon: Users, color: 'bg-sky-500' },
      { type: 'assignment', label: 'Assignment', icon: Target, color: 'bg-fuchsia-500' },
    ]
  },
  {
    name: 'Time',
    tools: [
      { type: 'schedule', label: 'Schedule', icon: Calendar, color: 'bg-red-400' },
      { type: 'timer', label: 'Timer', icon: Timer, color: 'bg-orange-400' },
      { type: 'delay', label: 'Delay', icon: Clock, color: 'bg-yellow-400' },
    ]
  },
  {
    name: 'Status',
    tools: [
      { type: 'success', label: 'Success', icon: CheckCircle, color: 'bg-green-400' },
      { type: 'error', label: 'Error', icon: XCircle, color: 'bg-red-400' },
      { type: 'warning', label: 'Warning', icon: AlertTriangle, color: 'bg-yellow-400' },
      { type: 'analytics', label: 'Analytics', icon: BarChart3, color: 'bg-blue-400' },
    ]
  },
  {
    name: 'System',
    tools: [
      { type: 'settings', label: 'Settings', icon: Settings, color: 'bg-gray-400' },
      { type: 'code', label: 'Code', icon: Code, color: 'bg-slate-600' },
      { type: 'approval', label: 'Approval', icon: FileCheck, color: 'bg-indigo-400' },
      { type: 'send', label: 'Send', icon: Send, color: 'bg-teal-400' },
    ]
  }
];

const ToolPanel = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string, label: string, icon?: any) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/nodelabel', label);
    event.dataTransfer.setData('application/nodeicon', icon?.name || '');
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-80 h-full glass-panel bg-white/70 backdrop-blur-sm border-r border-slate-200 overflow-y-auto">
      <div className="p-4 border-b border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800">Tool Panel</h3>
        <p className="text-sm text-slate-600">Drag tools to canvas</p>
      </div>
      
      <div className="p-4 space-y-6">
        {toolCategories.map((category) => (
          <div key={category.name}>
            <h4 className="text-sm font-medium text-slate-700 mb-3 uppercase tracking-wide">
              {category.name}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {category.tools.map((tool) => (
                <div
                  key={tool.type}
                  className="flex flex-col items-center p-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-grab active:cursor-grabbing transition-all duration-200 hover:shadow-md"
                  draggable
                  onDragStart={(event) => onDragStart(event, tool.type, tool.label, tool.icon)}
                >
                  <div className={`p-2 rounded-lg ${tool.color} mb-2`}>
                    <tool.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-slate-700 text-center font-medium">
                    {tool.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolPanel;
