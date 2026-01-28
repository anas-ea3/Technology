"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Twitter, Linkedin, Link2, Check } from "lucide-react";

interface ShareButtonsProps {
  /** URL to share */
  url: string;
  /** Title for sharing */
  title: string;
}

/**
 * Social share buttons for Twitter, LinkedIn, and copy link.
 */
export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareOnTwitter = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    window.open(tweetUrl, "_blank", "noopener,noreferrer");
  };

  const shareOnLinkedIn = () => {
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(linkedInUrl, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const buttonClass =
    "flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-all hover:bg-[#703a95] hover:text-white";

  return (
    <div className="flex items-center gap-2">
      <span className="mr-2 text-sm font-medium text-zinc-500">Share</span>

      <motion.button
        onClick={shareOnTwitter}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={buttonClass}
        aria-label="Share on Twitter"
      >
        <Twitter className="h-4 w-4" />
      </motion.button>

      <motion.button
        onClick={shareOnLinkedIn}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={buttonClass}
        aria-label="Share on LinkedIn"
      >
        <Linkedin className="h-4 w-4" />
      </motion.button>

      <motion.button
        onClick={copyLink}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`${buttonClass} ${copied ? "bg-green-500 text-white" : ""}`}
        aria-label="Copy link"
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </motion.button>
    </div>
  );
}
