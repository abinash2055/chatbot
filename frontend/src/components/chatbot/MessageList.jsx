import ChatMessage from "./ChatMessage";
import ChatLoader from "./ChatLoader";
import ErrorMessage from "./ErrorMessage";

export default function MessageList({
  messages,
  loading,
  error,
  onRetry,
}) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((m) => (
        <ChatMessage key={m.id} message={m} />
      ))}

      {loading && <ChatLoader />}

      {error && (
        <ErrorMessage message={error} onRetry={onRetry} />
      )}
    </div>
  );
}