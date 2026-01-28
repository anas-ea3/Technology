"use client";

import ReactMarkdown from "react-markdown";

interface BlogContentProps {
  /** Raw markdown content */
  content: string;
}

/**
 * Blog post content renderer using react-markdown.
 */
export function BlogContent({ content }: BlogContentProps) {
  // Remove frontmatter from content
  const contentWithoutFrontmatter = content.replace(/^---[\s\S]*?---\n*/, "");

  return (
    <div className="prose prose-lg prose-zinc max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[#703a95] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-4 prose-ul:mb-4 prose-li:mb-1">
      <ReactMarkdown>{contentWithoutFrontmatter}</ReactMarkdown>
    </div>
  );
}
