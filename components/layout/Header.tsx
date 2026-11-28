import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full h-16 bg-[#0c0d0e]">
      <div className="max-w-5xl h-full mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-extrabold text-white">
            하이라이트
          </span>
          <span className="text-xl font-extrabold text-[#0182ff]">
            댓글 복사기
          </span>
        </Link>
      </div>
    </header>
  );
}
