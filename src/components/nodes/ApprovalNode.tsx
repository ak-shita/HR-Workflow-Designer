import type { FC } from 'react'
import { ShieldCheck, UserCircle2 } from 'lucide-react'
import { Handle, Position, type NodeProps } from 'reactflow'
import type { ApprovalNodeData } from '../../types/workflow'

const ApprovalNode: FC<NodeProps<ApprovalNodeData>> = ({ data }) => {
  return (
    <div className="min-w-72 rounded-lg border border-slate-200 border-l-4 border-l-amber-500 bg-white p-4 font-sans shadow-sm transition-shadow hover:shadow-md">
      <Handle
        type="target"
        position={Position.Top}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />

      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
          <p className="text-xs text-slate-500">Approval</p>
        </div>
        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
          Gate
        </span>
      </div>

      <h3 className="mt-2 text-sm font-semibold text-slate-900">{data.title}</h3>

      <div className="mt-3 flex items-center gap-1.5 rounded-md bg-slate-50 px-2 py-1.5 text-xs text-slate-500">
        <UserCircle2 className="h-3.5 w-3.5 text-amber-500" />
        <span>{data.approverRole}</span>
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Auto-approve after <span className="font-medium text-slate-700">{data.autoApproveThreshold}h</span>
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="h-2 w-2 border-2 border-white bg-slate-400"
      />
    </div>
  )
}

export default ApprovalNode
