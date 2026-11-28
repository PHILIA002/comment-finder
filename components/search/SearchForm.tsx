"use client";

import { useState } from "react";
import SearchPanel from "./SearchPanel";
import SearchResults from "./SearchResults";
import { CommentItem } from "./types";

export default function SearchForm() {
  const [url, setUrl] = useState("");
  const [nickname, setNickname] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CommentItem[]>([]);

  const handleSearch = async () => {
    if (!url.trim() || !nickname.trim() || loading) return;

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

      if (!res.ok) {
        throw new Error("검색 요청에 실패했습니다.");
      }

      const data = await res.json();
      setResults(data.comments || []);
    } catch (error) {
      console.error(error);
      setResults([]);
      alert("검색 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-5">
      <SearchPanel
        url={url}
        nickname={nickname}
        loading={loading}
        onUrlChange={setUrl}
        onNicknameChange={setNickname}
        onSearch={handleSearch}
      />

      <SearchResults
        results={results}
        loading={loading}
      />
    </div>
  );
}
