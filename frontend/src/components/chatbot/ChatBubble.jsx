export default function ChatBubble({ role, children, footer }) {
  const isUser = role === "user";

  return (
    <div
      className={`max-w-[80%] rounded-xl p-3 shadow ${
        isUser
          ? "bg-blue-100 text-black ml-auto"
          : "bg-white text-black"
      }`}
    >
      {children}
      {footer && <div className="mt-2 text-xs">{footer}</div>}
    </div>
  );
}