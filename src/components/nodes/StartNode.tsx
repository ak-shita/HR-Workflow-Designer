import type { FC } from 'react'
import { Play } from 'lucide-react'
import { Handle, Position, type NodeProps } from 'reactflow'
import type { StartNodeData } from '../../types/workflow'

const StartNode: FC<NodeProps<StartNodeData>> = ({ data }) => {
  return (
    <div className="min-w-72 rounded-lg border border-slate-200 border-l-4 border-l-emerald-400 bg-white p-4 font-sans shadow-sm transition-shadow hover:shadow-md">
      <Handle
        type="target"
        position={Position.Top}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
            <Play className="h-3.5 w-3.5" />
          </span>
          <p className="text-xs text-slate-500">Start</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
          Entry
        </span>
      </div>

      <h3 className="mt-3 text-sm font-semibold text-slate-900">{data.title}</h3>
      <div className="mt-3 rounded-md bg-slate-50 px-2 py-1.5">
        <p className="text-xs text-slate-500">
          Metadata keys: <span className="font-medium text-slate-700">{Object.keys(data.metadata).length}</span>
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

export default StartNode
