import {
  applyEdgeChanges,
  applyNodeChanges,
  type Edge,
  type EdgeChange,
  type NodeChange,
} from 'reactflow'
import { create } from 'zustand'
import type { WorkflowNode, WorkflowNodeData } from '../types/workflow'

interface WorkflowState {
  nodes: WorkflowNode[]
  edges: Edge[]
  selectedNodeId: string | null
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  addNode: (node: WorkflowNode) => void
  updateNodeData: (
    nodeId: string,
    data: Partial<WorkflowNodeData>,
  ) => void
  setNodes: (nodes: WorkflowNode[]) => void
  setEdges: (edges: Edge[]) => void
  setSelectedNodeId: (nodeId: string | null) => void
}

const initialNodes: WorkflowNode[] = [
  {
    id: 'start-node',
    type: 'start',
    position: { x: 120, y: 120 },
    data: { title: 'Workflow Start', metadata: { source: 'manual' } },
  },
  {
    id: 'task-node',
    type: 'task',
    position: { x: 120, y: 280 },
    data: {
      title: 'First Task',
      description: 'Collect employee onboarding documents.',
      assignee: 'HR Manager',
      dueDate: '2026-04-30',
    },
  },
  {
    id: 'approval-node',
    type: 'approval',
    position: { x: 120, y: 460 },
    data: {
      title: 'Manager Approval',
      approverRole: 'Department Head',
      autoApproveThreshold: 48,
    },
  },
  {
    id: 'automated-node',
    type: 'automated',
    position: { x: 120, y: 640 },
    data: {
      title: 'Trigger Email',
      actionId: 'send_email',
      actionParams: { to: 'employee@example.com', subject: 'Welcome' },
    },
  },
  {
    id: 'end-node',
    type: 'end',
    position: { x: 120, y: 820 },
    data: { endMessage: 'Workflow completed.', summaryFlag: true },
  },
]

const initialEdges: Edge[] = [
  { id: 'e-start-task', source: 'start-node', target: 'task-node' },
  { id: 'e-task-approval', source: 'task-node', target: 'approval-node' },
  {
    id: 'e-approval-automated',
    source: 'approval-node',
    target: 'automated-node',
  },
  { id: 'e-automated-end', source: 'automated-node', target: 'end-node' },
]

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: initialNodes,
  edges: initialEdges,
  selectedNodeId: null,
  onNodesChange: (changes) =>
    set((state) => ({
      nodes: applyNodeChanges<WorkflowNodeData>(changes, state.nodes),
    })),
  onEdgesChange: (changes) =>
    set((state) => ({ edges: applyEdgeChanges(changes, state.edges) })),
  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),
  updateNodeData: (nodeId, data) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                ...data,
              },
            }
          : node,
      ),
    })),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
}))
