export default function ChatBubble({ role, children, footer }) {
  const isUser = role === "user";

  return (
    <div
      className={`max-w-[80%] rounded-xl p-3 shadow ${
        isUser
          ? "bg-blue-600 text-white ml-auto"
          : "bg-gray-100"
      }`}
    >
      {children}
      {footer && <div className="mt-2 text-xs">{footer}</div>}
    </div>
  );
}