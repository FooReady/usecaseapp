"use client";

import { useRef, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "./ChatMessage";
import { useSessionStore } from "@/store/useSessionStore";
import { Send } from "lucide-react";

export function ChatPanel() {
  const { messages, addMessage } = useSessionStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    addMessage({
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    });
    setInput("");

    // Placeholder agent response (Phase 2 will use real AI)
    setTimeout(() => {
      addMessage({
        id: crypto.randomUUID(),
        role: "agent",
        content:
          "Great choice! Drag the tasks that apply to your role onto the canvas, and I'll help you map out the process.",
      });
    }, 800);
  };

  return (
    <div className="flex flex-col h-full bg-background border-r">
      <div className="px-4 py-3 border-b">
        <h2 className="text-sm font-semibold">Discovery Chat</h2>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1"
        />
        <Button type="submit" size="icon" variant="default">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
