"use client";

import { motion } from "framer-motion";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { FlowCanvas } from "@/components/canvas/FlowCanvas";
import { TaskLibrary } from "@/components/cards/TaskLibrary";

export function SplitLayout() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="flex h-screen w-full"
    >
      {/* Chat sidebar */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-[30%] min-w-[300px] max-w-[400px]"
      >
        <ChatPanel />
      </motion.div>

      {/* Canvas */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex-1"
      >
        <FlowCanvas />
      </motion.div>

      {/* Task library */}
      <motion.div
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="w-[220px]"
      >
        <TaskLibrary />
      </motion.div>
    </motion.div>
  );
}
