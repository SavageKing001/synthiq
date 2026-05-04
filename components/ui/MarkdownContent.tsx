"use client";

import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-lg font-bold text-slate-100 mb-3 mt-2 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-base font-semibold text-slate-100 mb-2 mt-4 first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-sm font-semibold text-slate-200 mb-1.5 mt-3 first:mt-0">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-sm text-slate-300 leading-relaxed mb-2 last:mb-0">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-slate-200">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-slate-400">{children}</em>
  ),
  ul: ({ children }) => (
    <ul className="my-2 space-y-1.5 list-none pl-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2 space-y-1.5 list-none pl-0">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="flex gap-2 text-sm text-slate-300 leading-relaxed [&>p]:mb-0">
      <span className="text-purple-400/60 shrink-0 mt-[3px] text-[9px] leading-[1.5rem]">◆</span>
      <span className="flex-1">{children}</span>
    </li>
  ),
  pre: ({ children }) => (
    <pre className="bg-slate-800/80 text-slate-300 p-3 rounded-lg font-mono overflow-x-auto my-2 text-xs">
      {children}
    </pre>
  ),
  code: ({ children, className }) =>
    className ? (
      <code className="text-slate-300 text-xs font-mono">{children}</code>
    ) : (
      <code className="bg-slate-800 text-purple-300 px-1.5 py-0.5 rounded text-xs font-mono">
        {children}
      </code>
    ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-purple-600 pl-3 italic text-slate-400 my-2">
      {children}
    </blockquote>
  ),
};

interface MarkdownContentProps {
  content: string;
  className?: string;
}

export default function MarkdownContent({ content, className }: MarkdownContentProps) {
  return (
    <div className={className}>
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}
