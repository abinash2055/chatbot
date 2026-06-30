import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import ChatLoader from "./ChatLoader";
import ErrorMessage from "./ErrorMessage";

export default function MessageList({
  messages,
  loading,
  error,
  onRetry,
}) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);
  const userScrolledUp = useRef(false);

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el) return;
    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 100;
    userScrolledUp.current = !isAtBottom;
  };

  useEffect(() => {
    if (!userScrolledUp.current) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  useEffect(() => {
    userScrolledUp.current = false;
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto p-4 space-y-3"
      onScroll={handleScroll}
    >
      {messages.map((m) => (
        <ChatMessage key={m.id} message={m} />
      ))}

      {loading && <ChatLoader />}

      {error && (
        <ErrorMessage message={error} onRetry={onRetry} />
      )}

      <div ref={bottomRef} />
    </div>
  );
}