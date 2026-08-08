"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ChatMessage from "@/components/ChatMessage";
import SignalIndicator from "@/components/SignalIndicator";

export default function Home() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const bottomRef = useRef<HTMLDivElement>(null);
  const isStreaming = status === "streaming" || status === "submitted";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    sendMessage({ text: trimmed });
    setInput("");
  };

  return (
    <div className="h-screen flex bg-base">
      {/* sidebar — instrument-panel styled channel list */}
      <aside className="w-64 border-r border-line bg-panel hidden md:flex flex-col">
        <div className="px-4 py-4 border-b border-line">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-signal" />
            <span className="font-mono text-sm tracking-widest text-ink">SIGNAL</span>
          </div>
          <p className="text-xs text-muted mt-1 font-mono">v0.1 — local session</p>
        </div>
        <div className="flex-1 px-3 py-3">
          <div className="text-[10px] uppercase tracking-widest text-muted px-2 mb-2 font-mono">
            Session
          </div>
          <div className="px-3 py-2 rounded-md bg-base border border-line text-sm text-ink">
            Current conversation
          </div>
        </div>
        <div className="px-4 py-3 border-t border-line text-[11px] text-muted font-mono leading-relaxed">
          Persistence, auth, and history are not wired up in this build — see README.
        </div>
      </aside>

      {/* main chat column */}
      <main className="flex-1 flex flex-col">
        <header className="border-b border-line px-6 py-3 flex items-center justify-between">
          <span className="font-mono text-xs text-muted tracking-widest">
            Synora
          </span>
          <span className="font-mono text-[10px] text-muted">
            {messages.length} message{messages.length !== 1 ? "s" : ""}
          </span>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto mb-4 rounded-full border border-signal/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-signal animate-pulse-trace" />
                </div>
                <p className="text-muted text-sm font-mono">
                  send a message to open the channel
                </p>
              </div>
            </div>
          )}

          <div className="max-w-3xl mx-auto">
            {messages.map((m) => (
              <ChatMessage key={m.id} message={m} />
            ))}
            {isStreaming && <SignalIndicator />}
            <div ref={bottomRef} />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-line px-6 py-4"
        >
          <div className="max-w-3xl mx-auto flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              disabled={isStreaming}
              className="flex-1 bg-panel border border-line rounded-lg px-4 py-3 text-sm text-ink placeholder:text-muted outline-none focus:border-signal/60 transition-colors disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              className="px-5 py-3 rounded-lg bg-signal text-base font-mono text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-signal/90 transition-colors"
            >
              send
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
