import { Handle, Position } from 'reactflow';
import { ClipboardCheck } from 'lucide-react';

export default function TaskNode({ data, selected }: any) {
  return (
    <div className={`bg-white border border-slate-200 rounded-xl min-w-[240px] shadow-sm transition-shadow ${selected ? 'shadow-lg' : ''}`}>
      <div className="border-l-[6px] border-blue-500 rounded-l-xl p-4">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-1.5">
             <div className="p-1 bg-blue-50 rounded">
                <ClipboardCheck size={14} className="text-blue-600" />
             </div>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Human Task</span>
          </div>
          <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">Active</span>
        </div>
        
        <h4 className="text-sm font-bold text-slate-900 mb-1 leading-snug">{data.title}</h4>
        <p className="text-[11px] text-slate-500 line-clamp-2 mb-4 leading-relaxed">{data.description}</p>
        
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-indigo-100 border border-white flex items-center justify-center text-[10px] font-bold text-indigo-700 shadow-sm">
              {data.assignee?.charAt(0) || 'U'}
            </div>
            <span className="text-[11px] font-bold text-slate-700">{data.assignee || 'Unassigned'}</span>
          </div>
          <span className="text-[10px] font-medium text-slate-400 italic">{data.dueDate || 'No date'}</span>
        </div>
      </div>
      
      <Handle type="target" position={Position.Top} className="!bg-slate-300 !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-slate-300 !w-2 !h-2" />
    </div>
  );
}