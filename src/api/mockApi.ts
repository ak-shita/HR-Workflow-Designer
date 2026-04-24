import type { Edge } from 'reactflow'
import type { WorkflowNode } from '../types/workflow'

export interface AutomationDefinition {
  id: string
  label: string
  params: string[]
}

export interface ExecutionLog {
  step: number
  status: 'success' | 'pending' | 'failed'
  message: string
}

const automations: AutomationDefinition[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
]

export const getAutomations = async (): Promise<AutomationDefinition[]> =>
  Promise.resolve(automations)

export const simulateWorkflow = async (
  nodes: WorkflowNode[],
  edges: Edge[],
): Promise<ExecutionLog[]> =>
  new Promise((resolve) => {
    window.setTimeout(() => {
      const sortedNodes = [...nodes].sort((a, b) => a.position.y - b.position.y)
      const logs: ExecutionLog[] = sortedNodes.map((node, index) => {
        if (node.type === 'start') {
          return {
            step: index + 1,
            status: 'success' as const,
            message: 'Workflow Started',
          }
        }

        if (node.type === 'task') {
          const assignee =
            'assignee' in node.data && typeof node.data.assignee === 'string'
              ? node.data.assignee
              : 'Unassigned'
          return {
            step: index + 1,
            status: 'pending' as const,
            message: `Task Assigned to ${assignee}`,
          }
        }

        if (node.type === 'approval') {
          const role =
            'approverRole' in node.data &&
            typeof node.data.approverRole === 'string'
              ? node.data.approverRole
              : 'Approver'
          return {
            step: index + 1,
            status: 'pending' as const,
            message: `Awaiting ${role} approval`,
          }
        }

        if (node.type === 'automated') {
          const actionId =
            'actionId' in node.data && typeof node.data.actionId === 'string'
              ? node.data.actionId
              : 'automation'
          return {
            step: index + 1,
            status: 'success' as const,
            message: `Automation ${actionId} executed`,
          }
        }

        return {
          step: index + 1,
          status: 'success' as const,
          message: 'Workflow Ended',
        }
      })

      if (edges.length === 0 && logs.length > 0) {
        logs[0] = {
          ...logs[0],
          status: 'failed',
          message: 'Workflow has no connections.',
        }
      }

      resolve(logs)
    }, 1500)
  })
