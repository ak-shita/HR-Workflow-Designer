import {
  useMemo,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react'
import {
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  PlayCircle,
  Settings2,
  Sparkles,
} from 'lucide-react'
import { useWorkflowStore } from '../store/workflowStore'
import type { TaskNodeData } from '../types/workflow'

const DRAG_MIME_TYPE = 'application/x-workflow-node'

type SidebarTab = 'add' | 'configure'

const nodePalette = [
  {
    type: 'start',
    label: 'Start',
    hint: 'Entry point',
    icon: PlayCircle,
    border: 'border-l-emerald-400',
  },
  {
    type: 'task',
    label: 'Task',
    hint: 'Human action',
    icon: ClipboardCheck,
    border: 'border-l-blue-500',
  },
  {
    type: 'approval',
    label: 'Approval',
    hint: 'Decision gate',
    icon: CheckCircle2,
    border: 'border-l-amber-500',
  },
  {
    type: 'automated',
    label: 'Automated',
    hint: 'System execution',
    icon: Bot,
    border: 'border-l-indigo-500',
  },
  {
    type: 'end',
    label: 'End',
    hint: 'Workflow close',
    icon: Flag,
    border: 'border-l-rose-400',
  },
] as const

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState<SidebarTab>('add')
  const nodes = useWorkflowStore((state) => state.nodes)
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId)
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData)

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  )

  const selectedTaskNode =
    selectedNode?.type === 'task' ? (selectedNode.data as TaskNodeData) : null

  const handleDragStart =
    (nodeType: (typeof nodePalette)[number]['type']) =>
    (event: DragEvent<HTMLButtonElement>) => {
      event.dataTransfer.setData(DRAG_MIME_TYPE, nodeType)
      event.dataTransfer.effectAllowed = 'move'
    }

  const handleTaskChange =
    (key: keyof TaskNodeData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (!selectedNodeId) {
        return
      }
      updateNodeData(selectedNodeId, { [key]: event.target.value })
    }

  return (
    <aside className="h-full w-[350px] border-l border-l-slate-200 bg-white">
      <div className="border-b border-slate-200 px-4 pb-3 pt-4">
        <h2 className="text-sm font-semibold text-slate-900">Workflow Sidebar</h2>
        <p className="mt-1 text-xs text-slate-500">Compose and configure flow nodes.</p>
      </div>

      <div className="grid grid-cols-2 border-b border-slate-200 p-2">
        <button
          type="button"
          onClick={() => setActiveTab('add')}
          className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'add'
              ? 'bg-slate-900 text-white'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          Add Node
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('configure')}
          className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
            activeTab === 'configure'
              ? 'bg-slate-900 text-white'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          Configure
        </button>
      </div>

      <div className="h-[calc(100%-120px)] overflow-y-auto p-4">
        {activeTab === 'add' ? (
          <div className="space-y-2">
            {nodePalette.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.type}
                  type="button"
                  draggable
                  onDragStart={handleDragStart(item.type)}
                  className={`w-full rounded-lg border border-slate-200 border-l-4 bg-white p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${item.border}`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-700" />
                    <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{item.hint}</p>
                </button>
              )
            })}
          </div>
        ) : (
          <div>
            {!selectedNode ? (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Select a node to configure.</p>
              </div>
            ) : selectedNode.type === 'task' && selectedTaskNode ? (
              <form className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Title
                  </label>
                  <input
                    required
                    value={selectedTaskNode.title}
                    onChange={handleTaskChange('title')}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={selectedTaskNode.description}
                    onChange={handleTaskChange('description')}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Assignee
                  </label>
                  <input
                    value={selectedTaskNode.assignee}
                    onChange={handleTaskChange('assignee')}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={selectedTaskNode.dueDate}
                    onChange={handleTaskChange('dueDate')}
                    className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-slate-900"
                  />
                </div>
              </form>
            ) : (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <Settings2 className="h-4 w-4 text-slate-500" />
                  <p className="text-sm font-semibold text-slate-900">
                    {selectedNode.type} node selected
                  </p>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Task node fields are editable in this phase.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="border-t border-slate-200 px-4 py-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-2.5 py-1">
          <Sparkles className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-xs text-slate-500">Drag nodes into the canvas</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
