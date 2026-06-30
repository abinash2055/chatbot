import Header from "./Header";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import EmptyState from "./EmptyState";

export default function ChatWindow(props) {
  const {
    messages,
    loading,
    error,
    sendMessage,
    retryLastMessage,
    clearChat,
  } = props;

  return (
    <div className="flex h-full flex-col">
      <Header clearChat={clearChat} />

      <div className="flex-1 overflow-y-auto min-h-0">
        {messages.length <= 1 ? (
          <EmptyState onSelect={sendMessage} />
        ) : (
          <MessageList
            messages={messages}
            loading={loading}
            error={error}
            onRetry={retryLastMessage}
          />
        )}
      </div>

      <ChatInput onSend={sendMessage} loading={loading} />
    </div>
  );
}