"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSessionStore } from "@/store/useSessionStore";
import { SplitLayout } from "@/components/layout/SplitLayout";
import { ArrowRight } from "lucide-react";

const AGENT_GREETING =
  "Hi! I\u2019m here to help you discover how AI could work inside your day-to-day. Let\u2019s start simple \u2014 what\u2019s your role?";

export default function Home() {
  const { phase, setPhase, setRole, addMessage } = useSessionStore();
  const [roleInput, setRoleInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = roleInput.trim();
    if (!text) return;

    setRole(text);

    addMessage({
      id: "agent-greeting",
      role: "agent",
      content: AGENT_GREETING,
    });
    addMessage({
      id: "user-role",
      role: "user",
      content: text,
    });
    addMessage({
      id: "agent-role-ack",
      role: "agent",
      content: `Great \u2014 here are things people in your role typically do. Drag in what applies to you, and we\u2019ll map out your process together.`,
    });

    setPhase("discovery");
  };

  return (
    <AnimatePresence mode="wait">
      {phase === "landing" ? (
        <motion.main
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="flex min-h-screen flex-col items-center justify-center px-4"
        >
          <div className="w-full max-w-xl text-center space-y-8">
            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight">
                AI Use Case Discovery
              </h1>
              <p className="text-muted-foreground text-lg">
                Discover how AI agents could automate your workflows
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-muted/50 rounded-2xl p-6 text-left"
            >
              <p className="text-sm text-foreground leading-relaxed">
                {AGENT_GREETING}
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="flex gap-3">
              <Input
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                placeholder='e.g. "Finance Manager", "HR Lead", "Operations Director"'
                className="flex-1 h-12 text-base"
                autoFocus
              />
              <Button type="submit" size="lg" className="h-12 px-6">
                Start
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <p className="text-xs text-muted-foreground">
              We&apos;ll show you relevant tasks and help you build a process
              diagram
            </p>
          </div>
        </motion.main>
      ) : (
        <motion.div
          key="discovery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <SplitLayout />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
