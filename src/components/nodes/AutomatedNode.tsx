import type { FC } from 'react'
import { Zap } from 'lucide-react'
import { Handle, Position, type NodeProps } from 'reactflow'
import type { AutomatedNodeData } from '../../types/workflow'

const AutomatedNode: FC<NodeProps<AutomatedNodeData>> = ({ data }) => {
  return (
    <div className="min-w-72 rounded-lg border border-slate-200 border-l-4 border-l-indigo-500 bg-white p-4 font-sans shadow-sm transition-shadow hover:shadow-md">
      <Handle
        type="target"
        position={Position.Top}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <Zap className="h-3.5 w-3.5 text-indigo-500" />
          <p className="text-xs text-slate-500">Automated</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-600">
          System
        </span>
      </div>

      <h3 className="mt-2 text-sm font-semibold text-slate-900">{data.title}</h3>
      <p className="mt-1 text-xs text-slate-500">Action: {data.actionId}</p>

      <div className="mt-3 space-y-1 rounded-md bg-slate-50 px-2 py-1.5">
        <div className="h-1.5 w-full overflow-hidden rounded bg-slate-200">
          <div className="h-full w-3/4 rounded bg-indigo-400" />
        </div>
        <p className="text-xs text-slate-500">
          Params configured: <span className="font-medium text-slate-700">{Object.keys(data.actionParams).length}</span>
        </p>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />
    </div>
  )
}

export default AutomatedNode
