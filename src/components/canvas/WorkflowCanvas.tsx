import { useCallback, useMemo, type DragEvent } from 'react'
import ReactFlow, {
  Background,
  Controls,
  ReactFlowProvider,
  type NodeTypes,
  type OnConnect,
  useReactFlow,
  addEdge,
} from 'reactflow'
import { v4 as uuidv4 } from 'uuid'
import 'reactflow/dist/style.css'
import ApprovalNode from '../nodes/ApprovalNode'
import AutomatedNode from '../nodes/AutomatedNode'
import EndNode from '../nodes/EndNode'
import StartNode from '../nodes/StartNode'
import TaskNode from '../nodes/TaskNode'
import { useWorkflowStore } from '../../store/workflowStore'
import type { WorkflowNode } from '../../types/workflow'

const DRAG_MIME_TYPE = 'application/x-workflow-node'

const createNodeFromType = (
  nodeType: string,
  position: { x: number; y: number },
): WorkflowNode | null => {
  const id = uuidv4()

  if (nodeType === 'start') {
    return {
      id,
      type: 'start',
      position,
      data: { title: 'Workflow Start', metadata: { source: 'manual' } },
    }
  }

  if (nodeType === 'task') {
    return {
      id,
      type: 'task',
      position,
      data: {
        title: 'New Task',
        description: 'Define task details.',
        assignee: 'HR Manager',
        dueDate: new Date().toISOString().slice(0, 10),
      },
    }
  }

  if (nodeType === 'approval') {
    return {
      id,
      type: 'approval',
      position,
      data: {
        title: 'Approval Step',
        approverRole: 'Team Lead',
        autoApproveThreshold: 24,
      },
    }
  }

  if (nodeType === 'automated') {
    return {
      id,
      type: 'automated',
      position,
      data: {
        title: 'Automation',
        actionId: 'send_email',
        actionParams: { to: 'hr@company.com', subject: 'Workflow Update' },
      },
    }
  }

  if (nodeType === 'end') {
    return {
      id,
      type: 'end',
      position,
      data: { endMessage: 'Workflow completed.', summaryFlag: true },
    }
  }

  return null
}

const WorkflowCanvasInner = () => {
  const { screenToFlowPosition } = useReactFlow()
  const nodes = useWorkflowStore((state) => state.nodes)
  const edges = useWorkflowStore((state) => state.edges)
  const onNodesChange = useWorkflowStore((state) => state.onNodesChange)
  const onEdgesChange = useWorkflowStore((state) => state.onEdgesChange)
  const setEdges = useWorkflowStore((state) => state.setEdges)
  const addNode = useWorkflowStore((state) => state.addNode)
  const setSelectedNodeId = useWorkflowStore((state) => state.setSelectedNodeId)

  const nodeTypes = useMemo<NodeTypes>(
    () => ({
      start: StartNode,
      task: TaskNode,
      approval: ApprovalNode,
      automated: AutomatedNode,
      end: EndNode,
    }),
    [],
  )

  const onConnect: OnConnect = (connection) => {
    setEdges(addEdge(connection, edges))
  }

  const onDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault()
      const nodeType = event.dataTransfer.getData(DRAG_MIME_TYPE)
      if (!nodeType) {
        return
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })

      const newNode = createNodeFromType(nodeType, position)
      if (newNode) {
        addNode(newNode)
        setSelectedNodeId(newNode.id)
      }
    },
    [addNode, screenToFlowPosition, setSelectedNodeId],
  )

  return (
    <div className="h-full w-full bg-slate-50" onDragOver={onDragOver} onDrop={onDrop}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
        nodeTypes={nodeTypes}
        panOnScroll
        zoomOnScroll={false}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}

const WorkflowCanvas = () => (
  <ReactFlowProvider>
    <WorkflowCanvasInner />
  </ReactFlowProvider>
)

export default WorkflowCanvas
