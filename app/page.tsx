import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <div className="px-4 text-center space-y-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] tracking-wide">
          俺のアプリ、爆誕。
        </h1>
        <div className="flex justify-center">
          <Link
            href="/about"
            className="inline-flex items-center rounded-full bg-white/10 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-sky-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Aboutページへ
          </Link>
        </div>
      </div>
    </main>
  );
}
