"use client";

import Image from "next/image";

import type { BlogAuthor } from "@/types/blog.types";

interface AuthorCardProps {
  /** Author information */
  author: BlogAuthor;
  /** Date of publication */
  date?: string;
}

/**
 * Author information card displayed on blog detail pages.
 */
export function AuthorCard({ author, date }: AuthorCardProps) {
  return (
    <div className="flex items-center gap-4">
      {author.avatar ? (
        <Image
          src={author.avatar}
          alt={author.name}
          width={48}
          height={48}
          className="rounded-full"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#703a95] to-[#532b6e] text-lg font-medium text-white">
          {author.name.charAt(0)}
        </div>
      )}
      <div>
        <p className="font-semibold text-zinc-900">{author.name}</p>
        <p className="text-sm text-zinc-500">{author.role}</p>
      </div>
    </div>
  );
}
