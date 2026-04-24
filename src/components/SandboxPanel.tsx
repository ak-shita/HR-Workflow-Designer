import { Loader2, PlayCircle, X } from 'lucide-react'
import { useState } from 'react'
import { simulateWorkflow, type ExecutionLog } from '../api/mockApi'
import { useWorkflowStore } from '../store/workflowStore'

interface SandboxPanelProps {
  open: boolean
  onClose: () => void
}

const statusStyles: Record<ExecutionLog['status'], string> = {
  success: 'bg-emerald-500',
  pending: 'bg-amber-500',
  failed: 'bg-rose-500',
}

const SandboxPanel = ({ open, onClose }: SandboxPanelProps) => {
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)
  const [logs, setLogs] = useState<ExecutionLog[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runSimulation = async () => {
    const hasStartNode = nodes.some((node) => node.type === 'start')

    if (!hasStartNode) {
      setError('Validation Error: Workflow must have a Start Node.')
      setLogs([])
      return
    }

    setError(null)
    setLoading(true)

    try {
      const result = await simulateWorkflow(nodes, edges)
      setLogs(result)
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return null
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-40 flex items-end bg-slate-950/10">
      <section className="pointer-events-auto w-full border-t border-slate-200 bg-white shadow-2xl">
        <div className="mx-auto w-full max-w-4xl p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Workflow Sandbox
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Run a mock execution and inspect each workflow step.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close sandbox panel"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={runSimulation}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <PlayCircle className="h-3.5 w-3.5" />
              )}
              {loading ? 'Running...' : 'Run Simulation'}
            </button>
            <p className="text-xs text-slate-500">
              Nodes: {nodes.length} | Edges: {edges.length}
            </p>
          </div>

          {error ? <p className="mt-3 text-xs text-rose-600">{error}</p> : null}

          <div className="mt-4 max-h-64 overflow-y-auto pr-1">
            {logs.length === 0 && !loading ? (
              <p className="text-xs text-slate-500">
                No simulation logs yet. Run the workflow to populate the timeline.
              </p>
            ) : null}

            <ol className="space-y-3">
              {logs.map((log, index) => (
                <li key={`${log.step}-${log.message}`} className="relative pl-6">
                  {index !== logs.length - 1 ? (
                    <span className="absolute left-[7px] top-3 h-[calc(100%+0.75rem)] w-px bg-slate-200" />
                  ) : null}
                  <span
                    className={`absolute left-0 top-1.5 h-3 w-3 rounded-full ${statusStyles[log.status]}`}
                  />
                  <div className="rounded-md border border-slate-200 bg-white p-3">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Step {log.step} · {log.status}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {log.message}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SandboxPanel
