"use client";

import { Search, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";

interface CommentItem {
  author: string;
  content: string;
  link: string;
}

export default function SearchForm() {
  const [url, setUrl] = useState("");
  const [nickname, setNickname] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CommentItem[]>([]);

  const handleSearch = async () => {
    if (!url || !nickname) return;

    setLoading(true);

    try {
      const res = await fetch("/api/find", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url,
          nickname,
        }),
      });

      const data = await res.json();

      setResults(data.comments || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* 검색 영역 */}
      <div className="space-y-3">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="SOOP 게시글 주소 입력"
          className="
            w-full
            h-12
            px-4
            rounded-2xl
            bg-[#1a1a1a]
            border
            border-white/10
            text-sm
            text-white
            placeholder:text-gray-500
            focus:border-orange-400
            transition
          "
        />

        <div className="flex gap-2">
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="닉네임 또는 아이디"
            className="
              flex-1
              h-12
              px-4
              rounded-2xl
              bg-[#1a1a1a]
              border
              border-white/10
              text-sm
              text-white
              placeholder:text-gray-500
              focus:border-orange-400
              transition
            "
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button
            onClick={handleSearch}
            disabled={loading}
            className="
              h-12
              px-5
              rounded-2xl
              bg-orange-500
              hover:bg-orange-400
              disabled:opacity-50
              text-white
              flex
              items-center
              justify-center
              transition
            "
          >
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* 상태 */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-400">
          {loading
            ? "댓글 검색 중..."
            : `검색 결과 ${results.length}개`}
        </div>
      </div>

      {/* 결과 */}
      <div className="mt-4 space-y-3">
        {results.map((item, idx) => (
          <div
            key={idx}
            className="
              rounded-2xl
              border
              border-white/10
              bg-[#181818]
              p-4
              transition
              hover:border-orange-400/30
            "
          >
            {/* 상단 */}
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-orange-400">
                {item.author}
              </div>

              <div className="text-xs text-gray-500">
                #{idx + 1}
              </div>
            </div>

            {/* 내용 */}
            <div
              className="
                mt-3
                text-sm
                leading-relaxed
                text-gray-200
                whitespace-pre-wrap
                break-words
              "
            >
              {item.content}
            </div>

            {/* 버튼 */}
            <div className="mt-4 flex gap-2">
              <a
                href={item.link}
                target="_blank"
                className="
                  flex-1
                  h-10
                  rounded-xl
                  bg-[#222]
                  hover:bg-[#2a2a2a]
                  border
                  border-white/10
                  text-sm
                  text-white
                  flex
                  items-center
                  justify-center
                  gap-2
                  transition
                "
              >
                <ExternalLink size={16} />
                이동
              </a>

              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      item.link
                    );

                    alert("링크 복사 완료");
                  } catch {
                    prompt(
                      "직접 복사하세요.",
                      item.link
                    );
                  }
                }}
                className="
                  flex-1
                  h-10
                  rounded-xl
                  bg-orange-500
                  hover:bg-orange-400
                  text-sm
                  text-white
                  flex
                  items-center
                  justify-center
                  gap-2
                  transition
                "
              >
                <Copy size={16} />
                복사
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 빈 결과 */}
      {!loading && results.length === 0 && (
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-dashed
            border-white/10
            py-10
            text-center
            text-sm
            text-gray-500
          "
        >
          검색 결과가 없습니다.
        </div>
      )}
    </div>
  );
}