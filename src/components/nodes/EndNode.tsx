import type { FC } from 'react'
import { Flag } from 'lucide-react'
import { Handle, Position, type NodeProps } from 'reactflow'
import type { EndNodeData } from '../../types/workflow'

const EndNode: FC<NodeProps<EndNodeData>> = ({ data }) => {
  return (
    <div className="min-w-72 rounded-lg border border-slate-200 border-l-4 border-l-rose-400 bg-white p-4 font-sans shadow-sm transition-shadow hover:shadow-md">
      <Handle
        type="target"
        position={Position.Top}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <Flag className="h-3.5 w-3.5 text-rose-500" />
          <p className="text-xs text-slate-500">End</p>
        </div>
        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-600">
          Exit
        </span>
      </div>

      <h3 className="mt-2 text-sm font-semibold text-slate-900">{data.endMessage}</h3>
      <p className="mt-2 text-xs text-slate-500">
        Include summary: <span className="font-medium text-slate-700">{data.summaryFlag ? 'Yes' : 'No'}</span>
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />
    </div>
  )
}

export default EndNode
