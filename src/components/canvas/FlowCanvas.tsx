"use client";

import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useSessionStore } from "@/store/useSessionStore";

export function FlowCanvas() {
  const { nodes, edges, setNodes, setEdges } = useSessionStore();

  return (
    <div className="h-full w-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={() => {}}
        onEdgesChange={() => {}}
        fitView
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls />
      </ReactFlow>

      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-muted-foreground">
            <div className="text-4xl mb-3 opacity-30">&#x2B2A;</div>
            <p className="text-sm font-medium">
              Your process diagram will appear here
            </p>
            <p className="text-xs mt-1 opacity-70">
              Drag tasks from the right panel to get started
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
