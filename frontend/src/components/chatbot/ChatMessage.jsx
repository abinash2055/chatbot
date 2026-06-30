import { useState } from "react";
import ChatBubble from "./ChatBubble";
import Avatar from "./Avatar";
import MarkdownRenderer from "./MarkdownRenderer";
import { copyToClipboard } from "./utils";

export default function ChatMessage({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await copyToClipboard(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className={`flex gap-2 ${isUser ? "justify-end" : ""}`}>
      {!isUser && <Avatar role="assistant" size="sm" />}

      <ChatBubble
        role={message.role}
        footer={
          <div className="flex justify-between text-xs">
            <span>{message.timestamp}</span>
            <button onClick={handleCopy}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        }
      >
        <MarkdownRenderer>
          {message.content}
        </MarkdownRenderer>
      </ChatBubble>

      {isUser && <Avatar role="user" size="sm" />}
    </div>
  );
}