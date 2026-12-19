"use client";

import { useState } from "react";

// Sizes are illustrative (KB of JS), not measured.
const parts = [
  { name: "Header", kb: 4, needs: "chỉ hiển thị" },
  { name: "ProductList", kb: 38, needs: "đọc dữ liệu từ DB, dùng thư viện lớn" },
  { name: "MarkdownBody", kb: 62, needs: "thư viện markdown nặng" },
  { name: "LikeButton", kb: 3, needs: "cần onClick và state" },
  { name: "Footer", kb: 2, needs: "chỉ hiển thị" },
];
const mustBeClient = new Set(["LikeButton"]);

export default function ServerClient() {
  const [client, setClient] = useState<Set<string>>(new Set(parts.map((p) => p.name)));
  const toggle = (n: string) => {
    if (mustBeClient.has(n)) return;
    const s = new Set(client);
    s.has(n) ? s.delete(n) : s.add(n);
    setClient(s);
  };
  const total = parts.filter((p) => client.has(p.name)).reduce((a, p) => a + p.kb, 0);
  const max = parts.reduce((a, p) => a + p.kb, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <ul className="space-y-3">
        {parts.map((p) => {
          const isClient = client.has(p.name);
          const locked = mustBeClient.has(p.name);
          return (
            <li key={p.name} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0a0a0a] p-4">
              <div>
                <p className="font-mono font-semibold">&lt;{p.name} /&gt;</p>
                <p className="text-sm text-neutral-500">{p.needs}</p>
              </div>
              <button onClick={() => toggle(p.name)} disabled={locked}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition ${isClient ? "bg-amber-400 text-black" : "bg-emerald-400 text-black"} ${locked ? "cursor-not-allowed opacity-70" : "hover:scale-105"}`}>
                {isClient ? `"use client" · ${p.kb}KB` : "Server · 0KB"}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-[#0a0a0a] p-8 text-center">
        <p className="text-sm text-neutral-500">JS gửi xuống trình duyệt (minh hoạ)</p>
        <p className="my-2 text-6xl font-semibold tabular-nums">{total}<span className="text-2xl text-neutral-500"> KB</span></p>
        <div className="mx-auto h-3 w-full max-w-xs overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-500" style={{ width: `${(total / max) * 100}%` }} />
        </div>
        <p className="mt-5 text-sm text-neutral-400">Bấm từng component để đổi giữa Server và Client. Chỉ <b>LikeButton</b> thật sự cần là Client Component.</p>
      </div>
    </div>
  );
}
