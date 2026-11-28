
"use client";

import { Search } from "lucide-react";

interface SearchPanelProps {
  url: string;
  nickname: string;
  loading: boolean;
  onUrlChange: (value: string) => void;
  onNicknameChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchPanel({
  url,
  nickname,
  loading,
  onUrlChange,
  onNicknameChange,
  onSearch,
}: SearchPanelProps) {
  const isValid = url.trim() !== "" && nickname.trim() !== "";

  return (
    <div className="rounded-2xl bg-[#0c0d0e] p-4 sm:p-5 space-y-3">
      <input
        value={url}
        onChange={(e) => onUrlChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            document.getElementById("nickname-input")?.focus();
          }
        }}
        placeholder="SOOP 게시글 주소 입력"
        className="w-full h-11 px-3 rounded-xl bg-[#0c0d0e] border border-[#2f3137] text-sm text-white placeholder:text-[#777b85] outline-none focus:border-[#0182ff] transition-colors"
      />

      <div className="flex gap-2">
        <input
          id="nickname-input"
          value={nickname}
          onChange={(e) => onNicknameChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch();
          }}
          placeholder="닉네임 또는 아이디"
          className="flex-1 min-w-0 h-11 px-3 rounded-xl bg-[#0c0d0e] border border-[#2f3137] text-sm text-white placeholder:text-[#777b85] outline-none focus:border-[#0182ff] transition-colors"
        />

        <button
          onClick={onSearch}
          disabled={!isValid || loading}
          className="shrink-0 h-11 min-w-[76px] px-4 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-white transition-colors disabled:bg-[#3b3d45] disabled:text-[#858892] disabled:cursor-not-allowed enabled:bg-[#0182ff] enabled:hover:bg-[#44a3ff]"
        >
          <Search size={15} />
          {loading ? "검색 중" : "검색"}
        </button>
      </div>
    </div>
  );
}
