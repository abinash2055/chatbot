import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function MarkdownRenderer({ children }) {
  return (
    <div className="prose prose-sm max-w-none dark:prose-invert prose-pre:p-0 prose-code:before:hidden prose-code:after:hidden">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");

            if (!inline && match) {
              return (
                <SyntaxHighlighter
                  style={oneDark}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{
                    borderRadius: "10px",
                    margin: "12px 0",
                    fontSize: "14px",
                  }}
                  {...props}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              );
            }

            return (
              <code
                className="rounded bg-gray-100 px-1.5 py-0.5 dark:bg-zinc-700"
                {...props}
              >
                {children}
              </code>
            );
          },

          table({ children }) {
            return (
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300 dark:border-zinc-700">
                  {children}
                </table>
              </div>
            );
          },

          th({ children }) {
            return (
              <th className="border bg-gray-100 px-3 py-2 text-left dark:border-zinc-700 dark:bg-zinc-800">
                {children}
              </th>
            );
          },

          td({ children }) {
            return (
              <td className="border px-3 py-2 dark:border-zinc-700">
                {children}
              </td>
            );
          },

          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                {children}
              </a>
            );
          },

          blockquote({ children }) {
            return (
              <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-300">
                {children}
              </blockquote>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}