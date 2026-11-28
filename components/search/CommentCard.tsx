"use client";

import { Copy, ExternalLink } from "lucide-react";
import { CommentItem } from "./types";

interface CommentCardProps {
  item: CommentItem;
  index: number;
}

export default function CommentCard({
  item,
  index,
}: CommentCardProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.link);
      alert("링크 복사 완료");
    } catch {
      prompt("직접 복사하세요.", item.link);
    }
  };

  return (
    <div className="rounded-2xl bg-[#0c0d0e] p-4 transition-colors hover:border-[#0182ff]/60">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[#44a3ff]">
          {item.author}
        </span>

        <span className="text-xs text-[#777b85]">
          #{index + 1}
        </span>
      </div>

      <div className="mt-3 text-sm leading-relaxed text-[#e5e5e5] whitespace-pre-wrap break-words">
        {item.content}
      </div>

      <div className="mt-4 flex gap-2">
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-xl bg-[#202127] border border-[#2f3137] text-sm font-medium text-[#e5e5e5] flex items-center justify-center gap-2 transition-colors hover:bg-[#2b2d34]"
        >
          <ExternalLink size={15} />
          이동
        </a>

        <button
          onClick={handleCopy}
          className="flex-1 h-10 rounded-xl bg-[#0182ff] text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors hover:bg-[#44a3ff]"
        >
          <Copy size={15} />
          복사
        </button>
      </div>
    </div>
  );
}
