import type { Node } from 'reactflow'

export interface StartNodeData {
  title: string
  metadata: Record<string, string>
}

export interface TaskNodeData {
  title: string
  description: string
  assignee: string
  dueDate: string
}

export interface ApprovalNodeData {
  title: string
  approverRole: string
  autoApproveThreshold: number
}

export interface AutomatedNodeData {
  title: string
  actionId: string
  actionParams: Record<string, string>
}

export interface EndNodeData {
  endMessage: string
  summaryFlag: boolean
}

export type WorkflowNodeType = 'start' | 'task' | 'approval' | 'automated' | 'end'
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData

export type WorkflowNode = Node<WorkflowNodeData>
