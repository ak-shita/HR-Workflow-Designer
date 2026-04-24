# HR Workflow Designer Prototype

A modular, full-stack prototype of an HR Workflow Designer, built for the Tredence Studio AI Agents Engineering evaluation.

## For Quick Start

`npm install`
`npm run dev`

*Note: This project requires Node.js 20.19+ or Vite 5.4+ compatibility.*

## Architecture & State Management

The core architectural logic of this prototype is **strict separation of concerns** and **predictable state mutation**.

1. **State Layer (Zustand):** I actively avoided stuffing React Flow state (`nodes`, `edges`, `onNodesChange`) into local component `useState`. Instead, a global Zustand store (`src/store/workflowStore.ts`) acts as the single source of truth. This allows the Sidebar configuration forms and the Canvas to interact seamlessly without prop-drilling.
2. **UI/Canvas Separation:** The `WorkflowCanvas` component handles *only* rendering and coordinate math. The `Sidebar` handles data mutation. They communicate strictly through the global store. 
3. **Type Safety:** Strict TypeScript interfaces (`src/types/workflow.ts`) dictate the `data` payload for each node type (Start, Task, Approval, Automated, End), ensuring the dynamic forms cannot inject invalid schema into the graph.

## Design Decisions & Assumptions

* **Custom Nodes over Default:** Built 5 completely custom React Flow nodes to support complex, nested data visualization (e.g., assignee pills, colored type indicators) rather than relying on default labels.
* **Vercel/Linear Aesthetic:** Opted for a high-contrast, minimalist UI rather than heavy styling to ensure data density and enterprise-readiness. 
* **Mock API Abstraction:** The `/api/mockApi.ts` layer uses native Promises and `setTimeout` to simulate real network latency for the `/simulate` endpoint, validating the async loading states of the Sandbox panel.
* **Assumptions:** Assumed no backend persistence is required per the prompt. Workflow validation currently strictly checks for the presence of a "Start" node before allowing execution.

## Future Improvements

If time permitted, I would implement:

1. **Edge Validation:** Prevent cyclical dependencies and ensure nodes are logically connected (e.g., an End node cannot have a source handle).
2. **Persistent Storage:** Hydrate the Zustand store from `localStorage` or a mock Firebase DB on load.
3. **Expanded Action Library:** Dynamically fetch the Automated Step options directly from the `/automations` API endpoint to populate the form select inputs.
4. **UX Polish:** Increase the hit-area (padding) of the React Flow `<Handle>` components to make edge connection smoother for the end-user.