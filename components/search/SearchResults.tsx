import CommentCard from "./CommentCard";
import { CommentItem } from "./types";

interface SearchResultsProps {
  results: CommentItem[];
  loading: boolean;
}

export default function SearchResults({
  results,
  loading,
}: SearchResultsProps) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-sm text-[#a0a3ab]">
          {loading
            ? "댓글 검색 중..."
            : `검색 결과 ${results.length}개`}
        </span>
      </div>

      <div className="space-y-3">
        {results.map((item, index) => (
          <CommentCard
            key={index}
            item={item}
            index={index}
          />
        ))}
      </div>

      {!loading && results.length === 0 && (
        <div className="rounded-xl bg-[#0c0d0e] py-10 text-center text-sm text-[#777b85]">
          검색 결과가 없습니다.
        </div>
      )}
    </>
  );
}
