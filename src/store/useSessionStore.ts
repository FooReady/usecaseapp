import { create } from "zustand";
import type { Node, Edge } from "@xyflow/react";

export type Message = {
  id: string;
  role: "agent" | "user";
  content: string;
};

type Phase = "landing" | "discovery";

type SessionState = {
  phase: Phase;
  role: string;
  messages: Message[];
  nodes: Node[];
  edges: Edge[];
  setPhase: (phase: Phase) => void;
  setRole: (role: string) => void;
  addMessage: (message: Message) => void;
  addNode: (node: Node) => void;
  addEdge: (edge: Edge) => void;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  phase: "landing",
  role: "",
  messages: [],
  nodes: [],
  edges: [],
  setPhase: (phase) => set({ phase }),
  setRole: (role) => set({ role }),
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  addNode: (node) => set((state) => ({ nodes: [...state.nodes, node] })),
  addEdge: (edge) => set((state) => ({ edges: [...state.edges, edge] })),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
}));
