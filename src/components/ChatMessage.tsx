import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { UIMessage } from "ai";

export default function ChatMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";
  const text = message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-5`}>
      <div className={`max-w-[75%] ${isUser ? "order-2" : "order-1"}`}>
        <div className="flex items-center gap-2 mb-1 px-1">
          <span
            className={`text-[10px] font-mono uppercase tracking-widest ${
              isUser ? "text-trace" : "text-signal"
            }`}
          >
            {isUser ? "you" : "signal"}
          </span>
        </div>
        <div
          className={`rounded-lg px-4 py-3 border ${
            isUser
              ? "bg-trace/10 border-trace/30 text-ink"
              : "bg-panel border-line text-ink"
          }`}
        >
          <div className="prose-signal text-[15px]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
