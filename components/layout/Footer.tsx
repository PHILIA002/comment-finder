export default function Footer() {
  return (
    <footer className="w-full h-14 shrink-0">
      <div className="max-w-5xl h-full mx-auto px-4 flex flex-col items-center justify-center gap-1">
        <span className="text-xs text-[#62656e]">
          © {new Date().getFullYear()} 하이라이트 댓글 복사기. All rights reserved.
        </span>

        <span className="text-xs text-[#62656e]">
          Made by.{" "}
          <a
            href="https://sooplive.com/station/denny0408"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0182ff]/70 hover:text-[#44a3ff]/70 transition-colors"
          >
            (adsf)denny0408
          </a>
        </span>
      </div>
    </footer>
  );
}